# SlopeTracker — Deploy to Hostinger VPS with Docker

## Project Structure

```
slopes-tracker/
├── src/
│   ├── App.jsx          # Main React app (150+ resorts, GPS recording)
│   └── main.jsx         # React entry point
├── index.html           # HTML entry
├── package.json         # Dependencies
├── vite.config.js       # Vite bundler config
├── Dockerfile           # Multi-stage: Node build → Nginx serve
├── docker-compose.yml   # Docker Compose for Hostinger
├── nginx.conf           # Nginx config with SPA routing
├── .dockerignore        # Keep Docker image small
└── README.md            # This file
```

---

## Option A: Deploy via Hostinger Docker Manager (Easiest)

### 1. Push to GitHub

```bash
cd slopes-tracker
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/slopes-tracker.git
git branch -M main
git push -u origin main
```

### 2. Set Up Hostinger VPS

1. Log in to **hPanel** → **VPS** → **Manage**
2. If new VPS: Choose the **Docker** OS template (Ubuntu 24.04 + Docker pre-installed)
3. If existing VPS: Go to **OS & Panel** → **Operating System** → search "Docker" → install

### 3. Deploy via Docker Manager

1. In hPanel, go to your VPS → **Docker Manager**
2. Click **Deploy New Project**
3. Choose **"From GitHub Repository"**
4. Paste your repo URL: `https://github.com/YOUR_USERNAME/slopes-tracker`
5. It will auto-detect `docker-compose.yml`
6. Click **Deploy** — takes ~1-2 minutes
7. Your app is live at `http://YOUR_VPS_IP`

---

## Option B: Deploy via SSH (Manual)

### 1. SSH into your VPS

```bash
ssh root@YOUR_VPS_IP
```

### 2. Install Docker (if not already)

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install docker.io docker-compose -y
sudo systemctl start docker
sudo systemctl enable docker
```

### 3. Clone and deploy

```bash
cd /opt
git clone https://github.com/YOUR_USERNAME/slopes-tracker.git
cd slopes-tracker
docker-compose up -d --build
```

### 4. Verify

```bash
docker ps                        # Should show "slopes-tracker" running
curl http://localhost             # Should return HTML
```

Your app is live at `http://YOUR_VPS_IP`

---

## Option C: GitHub Actions Auto-Deploy

### 1. Add secrets to your GitHub repo

Go to **Settings** → **Secrets and variables** → **Actions** and add:
- `HOSTINGER_API_KEY` — from hPanel → **Account** → **API Keys**
- Add variable `HOSTINGER_VM_ID` — from your VPS URL: `hpanel.hostinger.com/vps/XXXXXX/overview`

### 2. Create workflow file

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Hostinger
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - name: Deploy to Hostinger
        uses: hostinger/deploy-on-vps@v2
        with:
          api-key: ${{ secrets.HOSTINGER_API_KEY }}
          virtual-machine: ${{ vars.HOSTINGER_VM_ID }}
          project-name: slopes-tracker
          docker-compose-path: docker-compose.yml
```

Now every push to `main` auto-deploys.

---

## Add a Custom Domain (Optional)

### 1. Point your domain to VPS

In your domain's DNS settings (Hostinger or wherever your domain is registered):
- **A Record**: `@` → `YOUR_VPS_IP`
- **A Record**: `www` → `YOUR_VPS_IP`

### 2. Add SSL with Let's Encrypt

SSH into your VPS and run:

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Stop the container temporarily
docker-compose down

# Get certificate (Nginx must be stopped)
sudo certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com

# Restart
docker-compose up -d
```

Then update `docker-compose.yml` to mount the certs:

```yaml
services:
  slopes-tracker:
    build: .
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /etc/letsencrypt:/etc/letsencrypt:ro
    restart: unless-stopped
```

And update `nginx.conf` to add the SSL server block:

```nginx
server {
    listen 443 ssl;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$host$request_uri;
}
```

Rebuild: `docker-compose up -d --build`

---

## Useful Commands

```bash
# View logs
docker logs slopes-tracker

# Rebuild after code changes
docker-compose up -d --build

# Stop
docker-compose down

# Check resource usage
docker stats slopes-tracker

# Enter container shell
docker exec -it slopes-tracker sh
```

---

## Notes

- **Sessions** are stored in the user's browser (localStorage). Each user's data stays on their device.
- **GPS recording** requires HTTPS in production (browsers block geolocation on plain HTTP except localhost). Set up SSL if you want GPS to work.
- The final Docker image is ~25MB (Alpine Nginx + static files).
- No backend server needed — it's a fully static site.
