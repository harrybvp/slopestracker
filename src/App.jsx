import { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ─── Comprehensive Worldwide Resort Data ─────────────────────────────────────
const RESORTS = [
  // CANADA
  { id:1, name:"Whistler Blackcomb", loc:"British Columbia", country:"CA", lat:50.1163, lng:-122.9574, trails:200, vert:1609, lifts:37, base:675, peak:2284, diff:{g:20,b:55,k:25} },
  { id:2, name:"Banff Sunshine", loc:"Alberta", country:"CA", lat:51.0784, lng:-115.7630, trails:145, vert:1070, lifts:12, base:1660, peak:2730, diff:{g:20,b:55,k:25} },
  { id:3, name:"Lake Louise", loc:"Alberta", country:"CA", lat:51.4254, lng:-116.1773, trails:145, vert:991, lifts:10, base:1646, peak:2637, diff:{g:25,b:45,k:30} },
  { id:4, name:"Revelstoke Mountain Resort", loc:"British Columbia", country:"CA", lat:51.0333, lng:-118.1642, trails:69, vert:1713, lifts:7, base:512, peak:2225, diff:{g:7,b:45,k:48} },
  { id:5, name:"Big White Ski Resort", loc:"British Columbia", country:"CA", lat:49.7225, lng:-118.9320, trails:118, vert:777, lifts:16, base:1508, peak:2319, diff:{g:18,b:56,k:26} },
  { id:6, name:"Sun Peaks Resort", loc:"British Columbia", country:"CA", lat:50.8837, lng:-119.8855, trails:137, vert:881, lifts:13, base:1255, peak:2152, diff:{g:10,b:58,k:32} },
  { id:7, name:"Kicking Horse Mountain", loc:"British Columbia", country:"CA", lat:51.2975, lng:-117.0483, trails:120, vert:1260, lifts:5, base:1190, peak:2450, diff:{g:20,b:20,k:60} },
  { id:8, name:"Mont Tremblant", loc:"Quebec", country:"CA", lat:46.2131, lng:-74.5860, trails:102, vert:645, lifts:14, base:265, peak:875, diff:{g:21,b:32,k:47} },
  { id:9, name:"Panorama Mountain Resort", loc:"British Columbia", country:"CA", lat:50.4601, lng:-116.2367, trails:120, vert:1220, lifts:10, base:1160, peak:2380, diff:{g:20,b:55,k:25} },
  { id:10, name:"Fernie Alpine Resort", loc:"British Columbia", country:"CA", lat:49.4629, lng:-115.0879, trails:142, vert:857, lifts:10, base:1068, peak:1925, diff:{g:30,b:40,k:30} },
  { id:11, name:"Marmot Basin", loc:"Alberta", country:"CA", lat:52.7990, lng:-117.7400, trails:91, vert:914, lifts:7, base:1698, peak:2612, diff:{g:30,b:35,k:35} },
  { id:12, name:"Silverstar Mountain", loc:"British Columbia", country:"CA", lat:50.3628, lng:-119.0611, trails:132, vert:760, lifts:12, base:1155, peak:1915, diff:{g:20,b:50,k:30} },

  // UNITED STATES
  { id:20, name:"Vail Ski Resort", loc:"Colorado", country:"US", lat:39.6403, lng:-106.3742, trails:195, vert:1052, lifts:31, base:2475, peak:3527, diff:{g:18,b:29,k:53} },
  { id:21, name:"Jackson Hole Mountain Resort", loc:"Wyoming", country:"US", lat:43.5877, lng:-110.8279, trails:133, vert:1262, lifts:13, base:1924, peak:3185, diff:{g:10,b:40,k:50} },
  { id:22, name:"Park City Mountain", loc:"Utah", country:"US", lat:40.6514, lng:-111.5080, trails:330, vert:945, lifts:41, base:2080, peak:3049, diff:{g:8,b:41,k:51} },
  { id:23, name:"Mammoth Mountain", loc:"California", country:"US", lat:37.6308, lng:-119.0326, trails:150, vert:945, lifts:25, base:2424, peak:3369, diff:{g:25,b:40,k:35} },
  { id:24, name:"Big Sky Resort", loc:"Montana", country:"US", lat:45.2833, lng:-111.4014, trails:300, vert:1393, lifts:36, base:2072, peak:3403, diff:{g:15,b:25,k:60} },
  { id:25, name:"Copper Mountain Resort", loc:"Colorado", country:"US", lat:39.5022, lng:-106.1497, trails:140, vert:826, lifts:22, base:2926, peak:3753, diff:{g:21,b:25,k:54} },
  { id:26, name:"Heavenly Mountain Resort", loc:"California/Nevada", country:"US", lat:38.9353, lng:-119.9400, trails:97, vert:1067, lifts:28, base:1995, peak:3060, diff:{g:20,b:45,k:35} },
  { id:27, name:"Brighton Resort", loc:"Utah", country:"US", lat:40.5980, lng:-111.5831, trails:66, vert:542, lifts:7, base:2669, peak:3212, diff:{g:21,b:40,k:39} },
  { id:28, name:"Okemo Mountain Resort", loc:"Vermont", country:"US", lat:43.4014, lng:-72.7170, trails:121, vert:655, lifts:19, base:343, peak:998, diff:{g:32,b:36,k:32} },
  { id:29, name:"Telluride Ski Resort", loc:"Colorado", country:"US", lat:37.9375, lng:-107.8123, trails:148, vert:1244, lifts:18, base:2659, peak:3831, diff:{g:23,b:36,k:41} },
  { id:30, name:"Aspen Snowmass", loc:"Colorado", country:"US", lat:39.2084, lng:-106.9490, trails:362, vert:1340, lifts:42, base:2473, peak:3813, diff:{g:6,b:47,k:47} },
  { id:31, name:"Steamboat Ski Resort", loc:"Colorado", country:"US", lat:40.4572, lng:-106.8045, trails:165, vert:1110, lifts:18, base:2103, peak:3221, diff:{g:14,b:42,k:44} },
  { id:32, name:"Breckenridge Ski Resort", loc:"Colorado", country:"US", lat:39.4817, lng:-106.0384, trails:187, vert:1036, lifts:34, base:2926, peak:3963, diff:{g:11,b:31,k:58} },
  { id:33, name:"Deer Valley Resort", loc:"Utah", country:"US", lat:40.6375, lng:-111.4783, trails:103, vert:914, lifts:21, base:2003, peak:2917, diff:{g:27,b:41,k:32} },
  { id:34, name:"Snowbird", loc:"Utah", country:"US", lat:40.5830, lng:-111.6508, trails:169, vert:975, lifts:14, base:2365, peak:3353, diff:{g:27,b:38,k:35} },
  { id:35, name:"Alta Ski Area", loc:"Utah", country:"US", lat:40.5884, lng:-111.6372, trails:116, vert:640, lifts:11, base:2600, peak:3216, diff:{g:25,b:40,k:35} },
  { id:36, name:"Squaw Valley / Palisades Tahoe", loc:"California", country:"US", lat:39.1968, lng:-120.2354, trails:177, vert:869, lifts:29, base:1890, peak:2760, diff:{g:25,b:45,k:30} },
  { id:37, name:"Sun Valley Resort", loc:"Idaho", country:"US", lat:43.6977, lng:-114.3511, trails:121, vert:1036, lifts:14, base:1752, peak:2789, diff:{g:36,b:42,k:22} },
  { id:38, name:"Stowe Mountain Resort", loc:"Vermont", country:"US", lat:44.5328, lng:-72.7815, trails:116, vert:725, lifts:13, base:390, peak:1116, diff:{g:16,b:59,k:25} },
  { id:39, name:"Killington Resort", loc:"Vermont", country:"US", lat:43.6045, lng:-72.7962, trails:155, vert:934, lifts:22, base:325, peak:1293, diff:{g:28,b:33,k:39} },
  { id:40, name:"Taos Ski Valley", loc:"New Mexico", country:"US", lat:36.5964, lng:-105.4541, trails:110, vert:942, lifts:14, base:2804, peak:3804, diff:{g:24,b:25,k:51} },
  { id:41, name:"Sugarbush Resort", loc:"Vermont", country:"US", lat:44.1372, lng:-72.8849, trails:111, vert:808, lifts:16, base:457, peak:1244, diff:{g:20,b:45,k:35} },
  { id:42, name:"Crystal Mountain", loc:"Washington", country:"US", lat:46.9282, lng:-121.5045, trails:57, vert:920, lifts:11, base:1341, peak:2134, diff:{g:23,b:57,k:20} },
  { id:43, name:"Mt. Bachelor", loc:"Oregon", country:"US", lat:43.9792, lng:-121.6886, trails:101, vert:1128, lifts:12, base:1775, peak:2764, diff:{g:15,b:25,k:60} },
  { id:44, name:"Whiteface Mountain", loc:"New York", country:"US", lat:44.3655, lng:-73.9026, trails:90, vert:1017, lifts:11, base:356, peak:1354, diff:{g:20,b:42,k:38} },
  { id:45, name:"Arapahoe Basin", loc:"Colorado", country:"US", lat:39.6426, lng:-105.8718, trails:147, vert:823, lifts:9, base:3286, peak:4036, diff:{g:10,b:30,k:60} },
  { id:46, name:"Winter Park Resort", loc:"Colorado", country:"US", lat:39.8868, lng:-105.7625, trails:166, vert:940, lifts:24, base:2743, peak:3676, diff:{g:8,b:19,k:73} },
  { id:47, name:"Snowbasin Resort", loc:"Utah", country:"US", lat:41.2161, lng:-111.8569, trails:104, vert:914, lifts:12, base:1951, peak:2865, diff:{g:20,b:50,k:30} },
  { id:48, name:"Squaw Creek / Northstar", loc:"California", country:"US", lat:39.2747, lng:-120.1210, trails:100, vert:701, lifts:20, base:1929, peak:2624, diff:{g:13,b:60,k:27} },
  { id:49, name:"Keystone Resort", loc:"Colorado", country:"US", lat:39.6069, lng:-105.9497, trails:128, vert:993, lifts:20, base:2835, peak:3782, diff:{g:12,b:34,k:54} },
  { id:50, name:"Crested Butte Mountain", loc:"Colorado", country:"US", lat:38.8999, lng:-106.9654, trails:121, vert:908, lifts:15, base:2775, peak:3707, diff:{g:23,b:20,k:57} },

  // AUSTRIA
  { id:60, name:"Sölden", loc:"Tyrol", country:"AT", lat:46.9657, lng:10.8670, trails:144, vert:1880, lifts:31, base:1350, peak:3340, diff:{g:30,b:38,k:32} },
  { id:61, name:"Penken / Mayrhofen", loc:"Tyrol", country:"AT", lat:47.1667, lng:11.8667, trails:78, vert:1300, lifts:21, base:630, peak:2095, diff:{g:25,b:45,k:30} },
  { id:62, name:"Kitzbühel", loc:"Tyrol", country:"AT", lat:47.4492, lng:12.3922, trails:170, vert:1200, lifts:54, base:800, peak:2000, diff:{g:28,b:42,k:30} },
  { id:63, name:"St. Anton am Arlberg", loc:"Tyrol", country:"AT", lat:47.1271, lng:10.2639, trails:300, vert:1507, lifts:87, base:1304, peak:2811, diff:{g:25,b:40,k:35} },
  { id:64, name:"Ischgl / Silvretta Arena", loc:"Tyrol", country:"AT", lat:47.0149, lng:10.2958, trails:239, vert:1380, lifts:45, base:1400, peak:2872, diff:{g:20,b:55,k:25} },
  { id:65, name:"Saalbach Hinterglemm", loc:"Salzburg", country:"AT", lat:47.3917, lng:12.6367, trails:270, vert:1000, lifts:70, base:1003, peak:2096, diff:{g:30,b:40,k:30} },
  { id:66, name:"Obergurgl-Hochgurgl", loc:"Tyrol", country:"AT", lat:46.8706, lng:11.0225, trails:112, vert:1300, lifts:25, base:1800, peak:3080, diff:{g:25,b:45,k:30} },
  { id:67, name:"Lech Zürs am Arlberg", loc:"Vorarlberg", country:"AT", lat:47.2090, lng:10.1428, trails:305, vert:1240, lifts:87, base:1450, peak:2811, diff:{g:25,b:45,k:30} },
  { id:68, name:"Hintertux Glacier", loc:"Tyrol", country:"AT", lat:47.0615, lng:11.6599, trails:86, vert:1750, lifts:20, base:1500, peak:3250, diff:{g:30,b:40,k:30} },
  { id:69, name:"Stubai Glacier", loc:"Tyrol", country:"AT", lat:47.0013, lng:11.3097, trails:66, vert:1500, lifts:26, base:1750, peak:3210, diff:{g:35,b:45,k:20} },
  { id:70, name:"Zell am See / Kaprun", loc:"Salzburg", country:"AT", lat:47.3239, lng:12.7958, trails:138, vert:2261, lifts:52, base:757, peak:3029, diff:{g:25,b:50,k:25} },
  { id:71, name:"Obertauern", loc:"Salzburg", country:"AT", lat:47.2528, lng:13.5608, trails:100, vert:1000, lifts:26, base:1740, peak:2313, diff:{g:30,b:40,k:30} },

  // SWITZERLAND
  { id:80, name:"Zermatt / Matterhorn", loc:"Valais", country:"CH", lat:46.0207, lng:7.7491, trails:200, vert:2279, lifts:52, base:1620, peak:3883, diff:{g:20,b:52,k:28} },
  { id:81, name:"St. Moritz / Corviglia", loc:"Graubünden", country:"CH", lat:46.4908, lng:9.8355, trails:88, vert:1498, lifts:24, base:1750, peak:3303, diff:{g:25,b:45,k:30} },
  { id:82, name:"Verbier", loc:"Valais", country:"CH", lat:46.0958, lng:7.2286, trails:410, vert:1943, lifts:82, base:1500, peak:3330, diff:{g:15,b:35,k:50} },
  { id:83, name:"Davos Klosters", loc:"Graubünden", country:"CH", lat:46.8027, lng:9.8360, trails:300, vert:2034, lifts:55, base:810, peak:2844, diff:{g:25,b:45,k:30} },
  { id:84, name:"Jungfrau Region", loc:"Bern", country:"CH", lat:46.5642, lng:7.9003, trails:213, vert:2134, lifts:45, base:796, peak:2970, diff:{g:30,b:40,k:30} },
  { id:85, name:"Laax / Flims", loc:"Graubünden", country:"CH", lat:46.8425, lng:9.2596, trails:224, vert:1918, lifts:28, base:1100, peak:3018, diff:{g:20,b:55,k:25} },
  { id:86, name:"Andermatt-Sedrun", loc:"Uri", country:"CH", lat:46.6367, lng:8.5942, trails:180, vert:1520, lifts:22, base:1444, peak:2963, diff:{g:20,b:40,k:40} },
  { id:87, name:"Crans-Montana", loc:"Valais", country:"CH", lat:46.3076, lng:7.4850, trails:140, vert:1500, lifts:27, base:1500, peak:3000, diff:{g:25,b:45,k:30} },
  { id:88, name:"Saas-Fee", loc:"Valais", country:"CH", lat:46.1039, lng:7.9281, trails:100, vert:1800, lifts:22, base:1800, peak:3600, diff:{g:20,b:50,k:30} },
  { id:89, name:"Engelberg-Titlis", loc:"Obwalden", country:"CH", lat:46.8186, lng:8.3966, trails:82, vert:2000, lifts:24, base:1000, peak:3020, diff:{g:25,b:40,k:35} },

  // FRANCE
  { id:100, name:"Chamonix Mont-Blanc", loc:"Haute-Savoie", country:"FR", lat:45.9237, lng:6.8694, trails:82, vert:2807, lifts:47, base:1035, peak:3842, diff:{g:15,b:33,k:52} },
  { id:101, name:"Val Thorens", loc:"Savoie", country:"FR", lat:45.2981, lng:6.5805, trails:150, vert:1300, lifts:32, base:2300, peak:3230, diff:{g:22,b:38,k:40} },
  { id:102, name:"Courchevel", loc:"Savoie", country:"FR", lat:45.4131, lng:6.6346, trails:150, vert:1400, lifts:58, base:1300, peak:2738, diff:{g:25,b:40,k:35} },
  { id:103, name:"Méribel", loc:"Savoie", country:"FR", lat:45.3972, lng:6.5658, trails:150, vert:1450, lifts:51, base:1400, peak:2952, diff:{g:25,b:40,k:35} },
  { id:104, name:"Les Deux Alpes", loc:"Isère", country:"FR", lat:45.0082, lng:6.1222, trails:96, vert:2300, lifts:47, base:1300, peak:3568, diff:{g:25,b:45,k:30} },
  { id:105, name:"Tignes", loc:"Savoie", country:"FR", lat:45.4696, lng:6.9064, trails:300, vert:1900, lifts:78, base:1550, peak:3450, diff:{g:20,b:46,k:34} },
  { id:106, name:"Val d'Isère", loc:"Savoie", country:"FR", lat:45.4479, lng:6.9800, trails:300, vert:1900, lifts:78, base:1550, peak:3450, diff:{g:15,b:46,k:39} },
  { id:107, name:"La Plagne", loc:"Savoie", country:"FR", lat:45.5061, lng:6.6772, trails:225, vert:2000, lifts:68, base:1250, peak:3250, diff:{g:20,b:50,k:30} },
  { id:108, name:"Les Arcs", loc:"Savoie", country:"FR", lat:45.5722, lng:6.8264, trails:200, vert:2000, lifts:54, base:1200, peak:3226, diff:{g:16,b:50,k:34} },
  { id:109, name:"Alpe d'Huez", loc:"Isère", country:"FR", lat:45.0919, lng:6.0694, trails:135, vert:2200, lifts:68, base:1135, peak:3330, diff:{g:17,b:40,k:43} },
  { id:110, name:"Avoriaz", loc:"Haute-Savoie", country:"FR", lat:46.1920, lng:6.7740, trails:307, vert:1000, lifts:49, base:1100, peak:2277, diff:{g:25,b:40,k:35} },
  { id:111, name:"Megève", loc:"Haute-Savoie", country:"FR", lat:45.8567, lng:6.6175, trails:233, vert:1650, lifts:79, base:850, peak:2353, diff:{g:32,b:38,k:30} },

  // ITALY
  { id:120, name:"Cortina d'Ampezzo", loc:"Veneto", country:"IT", lat:46.5369, lng:12.1349, trails:120, vert:1420, lifts:37, base:1224, peak:2930, diff:{g:30,b:40,k:30} },
  { id:121, name:"Val Gardena / Selva", loc:"South Tyrol", country:"IT", lat:46.5561, lng:11.7539, trails:175, vert:1200, lifts:83, base:1236, peak:2518, diff:{g:30,b:45,k:25} },
  { id:122, name:"Madonna di Campiglio", loc:"Trentino", country:"IT", lat:46.2318, lng:10.8268, trails:150, vert:1420, lifts:60, base:800, peak:2500, diff:{g:25,b:48,k:27} },
  { id:123, name:"Courmayeur", loc:"Aosta Valley", country:"IT", lat:45.7917, lng:6.9688, trails:100, vert:1400, lifts:17, base:1200, peak:2755, diff:{g:20,b:45,k:35} },
  { id:124, name:"Livigno", loc:"Lombardy", country:"IT", lat:46.5383, lng:10.1361, trails:115, vert:1410, lifts:32, base:1816, peak:2798, diff:{g:25,b:45,k:30} },
  { id:125, name:"Cervinia", loc:"Aosta Valley", country:"IT", lat:45.9364, lng:7.6311, trails:150, vert:1600, lifts:23, base:2050, peak:3480, diff:{g:25,b:45,k:30} },
  { id:126, name:"Bormio", loc:"Lombardy", country:"IT", lat:46.4686, lng:10.3700, trails:50, vert:1800, lifts:14, base:1225, peak:3012, diff:{g:20,b:35,k:45} },
  { id:127, name:"Kronplatz / Plan de Corones", loc:"South Tyrol", country:"IT", lat:46.7447, lng:11.9547, trails:119, vert:1300, lifts:32, base:973, peak:2275, diff:{g:30,b:40,k:30} },

  // JAPAN
  { id:140, name:"Niseko United", loc:"Hokkaido", country:"JP", lat:42.8625, lng:140.6987, trails:110, vert:889, lifts:30, base:260, peak:1149, diff:{g:30,b:40,k:30} },
  { id:141, name:"Hakuba Valley", loc:"Nagano", country:"JP", lat:36.6981, lng:137.8316, trails:135, vert:1071, lifts:48, base:750, peak:1831, diff:{g:25,b:40,k:35} },
  { id:142, name:"Furano", loc:"Hokkaido", country:"JP", lat:43.3419, lng:142.3497, trails:28, vert:955, lifts:9, base:245, peak:1209, diff:{g:40,b:40,k:20} },
  { id:143, name:"Myoko Kogen", loc:"Niigata", country:"JP", lat:36.8688, lng:138.8573, trails:32, vert:750, lifts:11, base:750, peak:1500, diff:{g:30,b:40,k:30} },
  { id:144, name:"Nozawa Onsen", loc:"Nagano", country:"JP", lat:36.9239, lng:138.6300, trails:36, vert:1085, lifts:20, base:565, peak:1650, diff:{g:30,b:40,k:30} },
  { id:145, name:"Rusutsu Resort", loc:"Hokkaido", country:"JP", lat:42.7472, lng:140.5536, trails:37, vert:594, lifts:18, base:400, peak:994, diff:{g:30,b:40,k:30} },
  { id:146, name:"Shiga Kogen", loc:"Nagano", country:"JP", lat:36.7847, lng:138.5231, trails:83, vert:980, lifts:51, base:1340, peak:2307, diff:{g:25,b:45,k:30} },
  { id:147, name:"Appi Kogen", loc:"Iwate", country:"JP", lat:39.9344, lng:140.9886, trails:21, vert:730, lifts:15, base:830, peak:1305, diff:{g:30,b:40,k:30} },

  // NORWAY
  { id:150, name:"Trysil", loc:"Innlandet", country:"NO", lat:61.3117, lng:12.2639, trails:71, vert:745, lifts:31, base:415, peak:1132, diff:{g:25,b:50,k:25} },
  { id:151, name:"Hemsedal", loc:"Viken", country:"NO", lat:60.8600, lng:8.3928, trails:52, vert:830, lifts:20, base:620, peak:1450, diff:{g:20,b:45,k:35} },
  { id:152, name:"Hafjell", loc:"Innlandet", country:"NO", lat:61.2339, lng:10.4372, trails:33, vert:835, lifts:7, base:195, peak:1030, diff:{g:30,b:40,k:30} },
  { id:153, name:"Kvitfjell", loc:"Innlandet", country:"NO", lat:61.4550, lng:10.1375, trails:33, vert:840, lifts:9, base:180, peak:1020, diff:{g:25,b:50,k:25} },
  { id:154, name:"Narvik Narvikfjellet", loc:"Nordland", country:"NO", lat:68.4419, lng:17.3872, trails:14, vert:900, lifts:5, base:0, peak:900, diff:{g:20,b:40,k:40} },

  // SWEDEN
  { id:160, name:"Åre", loc:"Jämtland", country:"SE", lat:63.3982, lng:13.0794, trails:91, vert:890, lifts:33, base:380, peak:1274, diff:{g:25,b:45,k:30} },
  { id:161, name:"Sälen", loc:"Dalarna", country:"SE", lat:61.1631, lng:13.2778, trails:107, vert:350, lifts:65, base:448, peak:860, diff:{g:40,b:40,k:20} },

  // FINLAND
  { id:165, name:"Levi", loc:"Lapland", country:"FI", lat:67.7947, lng:24.8139, trails:43, vert:325, lifts:26, base:200, peak:531, diff:{g:40,b:40,k:20} },
  { id:166, name:"Ruka", loc:"Kuusamo", country:"FI", lat:66.1667, lng:29.1167, trails:39, vert:201, lifts:21, base:200, peak:492, diff:{g:45,b:35,k:20} },

  // GERMANY
  { id:170, name:"Garmisch-Partenkirchen", loc:"Bavaria", country:"DE", lat:47.4950, lng:11.0969, trails:40, vert:1300, lifts:33, base:740, peak:2720, diff:{g:35,b:40,k:25} },
  { id:171, name:"Oberstdorf-Kleinwalsertal", loc:"Bavaria", country:"DE", lat:47.4129, lng:10.2793, trails:130, vert:1150, lifts:48, base:830, peak:2224, diff:{g:30,b:45,k:25} },

  // SPAIN
  { id:175, name:"Baqueira-Beret", loc:"Catalonia", country:"ES", lat:42.6994, lng:0.9467, trails:161, vert:1010, lifts:36, base:1500, peak:2510, diff:{g:25,b:45,k:30} },
  { id:176, name:"Sierra Nevada", loc:"Andalusia", country:"ES", lat:37.0958, lng:-3.3964, trails:131, vert:1200, lifts:21, base:2100, peak:3300, diff:{g:19,b:37,k:44} },

  // ANDORRA
  { id:178, name:"Grandvalira", loc:"Andorra", country:"AD", lat:42.5575, lng:1.7381, trails:210, vert:930, lifts:67, base:1710, peak:2640, diff:{g:25,b:50,k:25} },

  // NEW ZEALAND
  { id:180, name:"The Remarkables", loc:"Otago", country:"NZ", lat:-45.0453, lng:168.8158, trails:39, vert:357, lifts:7, base:1586, peak:1943, diff:{g:30,b:40,k:30} },
  { id:181, name:"Coronet Peak", loc:"Otago", country:"NZ", lat:-45.0889, lng:168.7250, trails:30, vert:462, lifts:7, base:1180, peak:1649, diff:{g:25,b:45,k:30} },
  { id:182, name:"Treble Cone", loc:"Otago", country:"NZ", lat:-44.6333, lng:168.9167, trails:27, vert:700, lifts:4, base:1260, peak:1960, diff:{g:10,b:45,k:45} },
  { id:183, name:"Mt Hutt", loc:"Canterbury", country:"NZ", lat:-43.4819, lng:171.5467, trails:25, vert:683, lifts:4, base:1400, peak:2086, diff:{g:25,b:50,k:25} },

  // AUSTRALIA
  { id:185, name:"Perisher", loc:"New South Wales", country:"AU", lat:-36.3758, lng:148.4117, trails:107, vert:360, lifts:47, base:1605, peak:2034, diff:{g:22,b:60,k:18} },
  { id:186, name:"Thredbo", loc:"New South Wales", country:"AU", lat:-36.5039, lng:148.3058, trails:50, vert:672, lifts:14, base:1365, peak:2037, diff:{g:16,b:67,k:17} },
  { id:187, name:"Falls Creek", loc:"Victoria", country:"AU", lat:-36.8625, lng:147.2756, trails:92, vert:267, lifts:14, base:1500, peak:1797, diff:{g:17,b:60,k:23} },
  { id:188, name:"Mt Buller", loc:"Victoria", country:"AU", lat:-37.1452, lng:146.4395, trails:55, vert:300, lifts:22, base:1400, peak:1805, diff:{g:25,b:45,k:30} },

  // ARGENTINA
  { id:190, name:"Las Leñas", loc:"Mendoza", country:"AR", lat:-35.1597, lng:-70.0750, trails:64, vert:1230, lifts:14, base:2240, peak:3430, diff:{g:20,b:30,k:50} },
  { id:191, name:"Cerro Catedral", loc:"Río Negro", country:"AR", lat:-41.1667, lng:-71.4500, trails:120, vert:1150, lifts:34, base:1030, peak:2180, diff:{g:25,b:40,k:35} },
  { id:192, name:"Chapelco", loc:"Neuquén", country:"AR", lat:-40.2000, lng:-71.3333, trails:29, vert:730, lifts:12, base:1250, peak:1980, diff:{g:30,b:40,k:30} },

  // CHILE
  { id:195, name:"Valle Nevado", loc:"Santiago", country:"CL", lat:-33.3667, lng:-70.2500, trails:37, vert:811, lifts:13, base:2860, peak:3670, diff:{g:20,b:30,k:50} },
  { id:196, name:"Portillo", loc:"Valparaíso", country:"CL", lat:-32.8333, lng:-70.1333, trails:23, vert:800, lifts:12, base:2590, peak:3310, diff:{g:15,b:35,k:50} },

  // SOUTH KOREA
  { id:200, name:"Yongpyong Resort", loc:"Gangwon", country:"KR", lat:37.6431, lng:128.6804, trails:28, vert:756, lifts:15, base:700, peak:1458, diff:{g:30,b:40,k:30} },
  { id:201, name:"Phoenix Snow Park", loc:"Gangwon", country:"KR", lat:37.5833, lng:128.3167, trails:22, vert:730, lifts:8, base:700, peak:1050, diff:{g:35,b:40,k:25} },

  // CHINA
  { id:205, name:"Wanlong Ski Resort", loc:"Hebei", country:"CN", lat:40.8333, lng:115.3333, trails:32, vert:510, lifts:6, base:1560, peak:2110, diff:{g:30,b:40,k:30} },
  { id:206, name:"Thaiwoo Ski Resort", loc:"Hebei", country:"CN", lat:40.8500, lng:115.3167, trails:31, vert:510, lifts:7, base:1560, peak:2160, diff:{g:30,b:40,k:30} },

  // INDIA
  { id:210, name:"Gulmarg", loc:"Kashmir", country:"IN", lat:34.0497, lng:74.3800, trails:12, vert:1330, lifts:5, base:2650, peak:3980, diff:{g:20,b:35,k:45} },

  // TURKEY
  { id:212, name:"Uludağ", loc:"Bursa", country:"TR", lat:40.1167, lng:29.1333, trails:28, vert:900, lifts:25, base:1550, peak:2543, diff:{g:35,b:40,k:25} },

  // GEORGIA
  { id:215, name:"Gudauri", loc:"Mtskheta-Mtianeti", country:"GE", lat:42.4617, lng:44.4703, trails:57, vert:1276, lifts:14, base:1990, peak:3279, diff:{g:20,b:45,k:35} },

  // ROMANIA
  { id:218, name:"Poiana Brașov", loc:"Brașov", country:"RO", lat:45.5903, lng:25.5575, trails:14, vert:775, lifts:11, base:1020, peak:1795, diff:{g:40,b:40,k:20} },

  // CZECH REPUBLIC
  { id:220, name:"Špindlerův Mlýn", loc:"Krkonoše", country:"CZ", lat:50.7261, lng:15.6089, trails:26, vert:575, lifts:14, base:702, peak:1310, diff:{g:35,b:40,k:25} },

  // POLAND
  { id:222, name:"Zakopane / Kasprowy Wierch", loc:"Lesser Poland", country:"PL", lat:49.2319, lng:19.9811, trails:14, vert:990, lifts:12, base:1010, peak:1985, diff:{g:30,b:40,k:30} },

  // SLOVENIA
  { id:224, name:"Kranjska Gora", loc:"Upper Carniola", country:"SI", lat:46.4844, lng:13.7842, trails:20, vert:430, lifts:18, base:810, peak:1291, diff:{g:35,b:40,k:25} },
  { id:225, name:"Vogel", loc:"Upper Carniola", country:"SI", lat:46.2653, lng:13.8203, trails:22, vert:665, lifts:7, base:570, peak:1800, diff:{g:30,b:45,k:25} },

  // BULGARIA
  { id:227, name:"Bansko", loc:"Blagoevgrad", country:"BG", lat:41.8389, lng:23.4872, trails:75, vert:1570, lifts:13, base:990, peak:2560, diff:{g:35,b:40,k:25} },

  // SCOTLAND
  { id:230, name:"Glenshee", loc:"Perthshire", country:"GB", lat:56.8819, lng:-3.4286, trails:36, vert:300, lifts:22, base:640, peak:917, diff:{g:30,b:45,k:25} },
  { id:231, name:"CairnGorm Mountain", loc:"Highlands", country:"GB", lat:57.1336, lng:-3.6703, trails:30, vert:451, lifts:11, base:635, peak:1097, diff:{g:30,b:50,k:20} },

  // LEBANON
  { id:235, name:"Mzaar Kfardebian", loc:"Mount Lebanon", country:"LB", lat:33.9750, lng:35.8500, trails:42, vert:800, lifts:18, base:1850, peak:2465, diff:{g:25,b:45,k:30} },

  // MOROCCO
  { id:237, name:"Oukaïmeden", loc:"High Atlas", country:"MA", lat:31.2033, lng:-7.8600, trails:10, vert:600, lifts:7, base:2600, peak:3258, diff:{g:30,b:40,k:30} },

  // IRAN
  { id:239, name:"Dizin", loc:"Alborz", country:"IR", lat:36.0472, lng:51.4083, trails:23, vert:900, lifts:9, base:2650, peak:3600, diff:{g:25,b:40,k:35} },

  // ICELAND
  { id:241, name:"Hlíðarfjall", loc:"Akureyri", country:"IS", lat:65.7167, lng:-18.1167, trails:23, vert:600, lifts:6, base:600, peak:1000, diff:{g:30,b:40,k:30} },
];

const COUNTRY_MAP = { CA:"Canada", US:"United States", AT:"Austria", CH:"Switzerland", FR:"France", IT:"Italy", JP:"Japan", NO:"Norway", SE:"Sweden", FI:"Finland", DE:"Germany", ES:"Spain", AD:"Andorra", NZ:"New Zealand", AU:"Australia", AR:"Argentina", CL:"Chile", KR:"South Korea", CN:"China", IN:"India", TR:"Turkey", GE:"Georgia", RO:"Romania", CZ:"Czech Republic", PL:"Poland", SI:"Slovenia", BG:"Bulgaria", GB:"United Kingdom", LB:"Lebanon", MA:"Morocco", IR:"Iran", IS:"Iceland" };
const COUNTRY_FLAGS = { CA:"🇨🇦", US:"🇺🇸", AT:"🇦🇹", CH:"🇨🇭", FR:"🇫🇷", IT:"🇮🇹", JP:"🇯🇵", NO:"🇳🇴", SE:"🇸🇪", FI:"🇫🇮", DE:"🇩🇪", ES:"🇪🇸", AD:"🇦🇩", NZ:"🇳🇿", AU:"🇦🇺", AR:"🇦🇷", CL:"🇨🇱", KR:"🇰🇷", CN:"🇨🇳", IN:"🇮🇳", TR:"🇹🇷", GE:"🇬🇪", RO:"🇷🇴", CZ:"🇨🇿", PL:"🇵🇱", SI:"🇸🇮", BG:"🇧🇬", GB:"🇬🇧", LB:"🇱🇧", MA:"🇲🇦", IR:"🇮🇷", IS:"🇮🇸" };
const COUNTRIES_SORTED = [...new Set(RESORTS.map(r => r.country))].sort((a, b) => (COUNTRY_MAP[a] || a).localeCompare(COUNTRY_MAP[b] || b));

// ─── Icons ───────────────────────────────────────────────────────────────────
const SearchIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const PlayIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21"/></svg>;
const StopIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>;
const PauseIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>;
const BackIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>;
const TrashIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>;
const PinIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const MtnIcon = ({size=40}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m8 3 4 8 5-5 7 14H0z"/></svg>;
const LoaderIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{animation:"spin 1s linear infinite"}}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>;

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fmt = s => { const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60; return h>0?`${h}h ${m}m ${sec}s`:m>0?`${m}m ${sec}s`:`${sec}s`; };
const haversine = (a,b,c,d)=>{const R=6371e3,dL=(c-a)*Math.PI/180,dN=(d-b)*Math.PI/180,x=Math.sin(dL/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(dN/2)**2;return R*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));};

function calcStats(pts) {
  let dist=0,mxSpd=0,eG=0,eL=0,mxE=-Infinity,mnE=Infinity;
  for(let i=1;i<pts.length;i++){
    const d=haversine(pts[i-1].lat,pts[i-1].lng,pts[i].lat,pts[i].lng); dist+=d;
    const dt=(pts[i].time-pts[i-1].time)/1000;
    if(dt>0){const sp=(d/dt)*3.6; if(sp>mxSpd&&sp<200)mxSpd=sp;}
    const de=(pts[i].alt||0)-(pts[i-1].alt||0);
    if(de>0)eG+=de; else eL+=Math.abs(de);
    if((pts[i].alt||0)>mxE)mxE=pts[i].alt||0;
    if((pts[i].alt||0)<mnE)mnE=pts[i].alt||0;
  }
  const tt=pts.length>1?(pts[pts.length-1].time-pts[0].time)/1000:0;
  return{dist,mxSpd,eG,eL,mxE,mnE,tt,avgSpd:tt>0?(dist/tt)*3.6:0};
}

// ─── Storage (localStorage for self-hosted) ─────────────────────────────────
async function loadSessions() {
  try {
    const raw = localStorage.getItem("slope_sessions_v2");
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
async function saveSessions(sessions) {
  try { localStorage.setItem("slope_sessions_v2", JSON.stringify(sessions)); } catch(e) { console.error("Storage save error:", e); }
}

// ─── Trail Map Canvas ────────────────────────────────────────────────────────
function TrailMap({ points, w = 340, h = 200 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c || points.length < 2) return;
    const ctx = c.getContext("2d"), dpr = window.devicePixelRatio || 1;
    c.width = w * dpr; c.height = h * dpr; ctx.scale(dpr, dpr);
    const p = 24, lats = points.map(p=>p.lat), lngs = points.map(p=>p.lng);
    const mLat=Math.min(...lats), xLat=Math.max(...lats), mLng=Math.min(...lngs), xLng=Math.max(...lngs);
    const rX=xLng-mLng||.001, rY=xLat-mLat||.001;
    const sc=Math.min((w-p*2)/rX,(h-p*2)/rY);
    const tx=lng=>p+(lng-mLng)*sc+((w-p*2)-rX*sc)/2;
    const ty=lat=>h-p-(lat-mLat)*sc-((h-p*2)-rY*sc)/2;
    ctx.fillStyle="#080f1c"; ctx.fillRect(0,0,w,h);
    // glow
    ctx.beginPath(); ctx.moveTo(tx(points[0].lng),ty(points[0].lat));
    for(let i=1;i<points.length;i++) ctx.lineTo(tx(points[i].lng),ty(points[i].lat));
    ctx.strokeStyle="rgba(56,189,248,0.12)"; ctx.lineWidth=8; ctx.lineCap="round"; ctx.lineJoin="round"; ctx.stroke();
    // altitude gradient
    const alts=points.map(p=>p.alt||0),mn=Math.min(...alts),mx=Math.max(...alts),ar=mx-mn||1;
    for(let i=1;i<points.length;i++){
      const t=(points[i].alt-mn)/ar;
      ctx.beginPath(); ctx.moveTo(tx(points[i-1].lng),ty(points[i-1].lat)); ctx.lineTo(tx(points[i].lng),ty(points[i].lat));
      ctx.strokeStyle=`hsl(${200-t*80},${80}%,${55+t*15}%)`; ctx.lineWidth=2.5; ctx.lineCap="round"; ctx.stroke();
    }
    // markers
    const dot=(x,y,col)=>{ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=1.5;ctx.stroke();};
    dot(tx(points[0].lng),ty(points[0].lat),"#22c55e");
    dot(tx(points[points.length-1].lng),ty(points[points.length-1].lat),"#ef4444");
  }, [points, w, h]);
  if(points.length<2) return <div style={{width:w,height:h,background:"#080f1c",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",color:"#475569",fontSize:13}}>Not enough GPS data</div>;
  return <canvas ref={ref} style={{width:w,height:h,borderRadius:12}}/>;
}

// ─── Elevation Profile ───────────────────────────────────────────────────────
function ElevProfile({ points, w = 340, h = 110 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c=ref.current; if(!c||points.length<2)return;
    const ctx=c.getContext("2d"),dpr=window.devicePixelRatio||1;
    c.width=w*dpr; c.height=h*dpr; ctx.scale(dpr,dpr);
    const pad={t:14,r:10,b:18,l:10},W=w-pad.l-pad.r,H=h-pad.t-pad.b;
    const alts=points.map(p=>p.alt||0),mn=Math.min(...alts),mx=Math.max(...alts),rng=mx-mn||1;
    ctx.fillStyle="#080f1c"; ctx.fillRect(0,0,w,h);
    ctx.beginPath(); ctx.moveTo(pad.l,pad.t+H);
    for(let i=0;i<points.length;i++){const x=pad.l+(i/(points.length-1))*W, y=pad.t+H-((alts[i]-mn)/rng)*H; ctx.lineTo(x,y);}
    ctx.lineTo(pad.l+W,pad.t+H); ctx.closePath();
    const g=ctx.createLinearGradient(0,pad.t,0,pad.t+H); g.addColorStop(0,"rgba(56,189,248,0.25)"); g.addColorStop(1,"rgba(56,189,248,0.02)");
    ctx.fillStyle=g; ctx.fill();
    ctx.beginPath();
    for(let i=0;i<points.length;i++){const x=pad.l+(i/(points.length-1))*W, y=pad.t+H-((alts[i]-mn)/rng)*H; i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
    ctx.strokeStyle="#38bdf8"; ctx.lineWidth=1.5; ctx.stroke();
    ctx.fillStyle="#64748b"; ctx.font="10px sans-serif"; ctx.textAlign="left";
    ctx.fillText(`${Math.round(mx)}m`,pad.l+2,pad.t+12);
    ctx.fillText(`${Math.round(mn)}m`,pad.l+2,pad.t+H-2);
  }, [points, w, h]);
  if(points.length<2) return null;
  return <canvas ref={ref} style={{width:w,height:h,borderRadius:8,marginTop:8}}/>;
}

// ─── Snowfall BG ─────────────────────────────────────────────────────────────
function Snow() {
  const ref = useRef(null);
  useEffect(()=>{
    const c=ref.current; if(!c)return; const ctx=c.getContext("2d"); let id;
    const flakes=[], resize=()=>{c.width=window.innerWidth;c.height=window.innerHeight;};
    resize(); window.addEventListener("resize",resize);
    for(let i=0;i<50;i++) flakes.push({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2+.5,dx:(Math.random()-.5)*.3,dy:Math.random()*.6+.2,o:Math.random()*.3+.08});
    const draw=()=>{ctx.clearRect(0,0,c.width,c.height);flakes.forEach(f=>{ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,255,${f.o})`;ctx.fill();f.x+=f.dx;f.y+=f.dy;if(f.y>c.height){f.y=-5;f.x=Math.random()*c.width;}if(f.x>c.width)f.x=0;if(f.x<0)f.x=c.width;});id=requestAnimationFrame(draw);};
    draw();
    return()=>{cancelAnimationFrame(id);window.removeEventListener("resize",resize);};
  },[]);
  return <canvas ref={ref} style={{position:"fixed",top:0,left:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:0}}/>;
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("resorts");
  const [search, setSearch] = useState("");
  const [countryFilter, setCF] = useState("All");
  const [selResort, setSelResort] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [sessionsLoaded, setSessionsLoaded] = useState(false);
  const [selSession, setSelSession] = useState(null);
  const [recording, setRecording] = useState(false);
  const [paused, setPaused] = useState(false);
  const [gpsPoints, setGpsPoints] = useState([]);
  const [recResort, setRecResort] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [gpsErr, setGpsErr] = useState(null);
  const [showAllCountries, setShowAll] = useState(false);
  const [page, setPage] = useState(1);
  const watchRef = useRef(null);
  const timerRef = useRef(null);
  const startRef = useRef(null);
  const pausedRef = useRef(0);
  const PER_PAGE = 24;

  // Load sessions from persistent storage on mount
  useEffect(() => { loadSessions().then(s => { setSessions(s); setSessionsLoaded(true); }); }, []);

  // Timer
  useEffect(() => {
    if (recording && !paused) {
      timerRef.current = setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000) + pausedRef.current), 1000);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [recording, paused]);

  const startRec = useCallback((resort) => {
    setRecResort(resort); setGpsPoints([]); setGpsErr(null); setElapsed(0); pausedRef.current = 0;
    startRef.current = Date.now(); setRecording(true); setPaused(false); setView("record");
    if (!navigator.geolocation) { setGpsErr("Geolocation not supported"); return; }
    watchRef.current = navigator.geolocation.watchPosition(
      pos => { setGpsPoints(prev => [...prev, { lat: pos.coords.latitude, lng: pos.coords.longitude, alt: pos.coords.altitude || 0, speed: pos.coords.speed || 0, time: Date.now() }]); setGpsErr(null); },
      err => setGpsErr(`GPS: ${err.message}`),
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 }
    );
  }, []);

  const pauseRec = () => { setPaused(true); pausedRef.current = elapsed; if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current); };
  const resumeRec = () => {
    setPaused(false); startRef.current = Date.now();
    watchRef.current = navigator.geolocation.watchPosition(
      pos => { setGpsPoints(prev => [...prev, { lat: pos.coords.latitude, lng: pos.coords.longitude, alt: pos.coords.altitude || 0, speed: pos.coords.speed || 0, time: Date.now() }]); setGpsErr(null); },
      err => setGpsErr(`GPS: ${err.message}`), { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 }
    );
  };

  const stopRec = async () => {
    setRecording(false); setPaused(false);
    if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current);
    if (gpsPoints.length > 1) {
      const stats = calcStats(gpsPoints);
      const session = { id: Date.now(), resort: recResort?.name || "Free Ride", date: new Date().toISOString(), points: gpsPoints, stats, duration: elapsed };
      const updated = [session, ...sessions];
      setSessions(updated);
      await saveSessions(updated);
      setSelSession(session); setView("session-detail");
    } else setView("resorts");
  };

  const deleteSession = async (id) => {
    const updated = sessions.filter(s => s.id !== id);
    setSessions(updated);
    await saveSessions(updated);
    if (selSession?.id === id) setView("sessions");
  };

  const filtered = useMemo(() => RESORTS.filter(r => {
    const ms = r.name.toLowerCase().includes(search.toLowerCase()) || r.loc.toLowerCase().includes(search.toLowerCase()) || (COUNTRY_MAP[r.country]||"").toLowerCase().includes(search.toLowerCase());
    return ms && (countryFilter === "All" || r.country === countryFilter);
  }), [search, countryFilter]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Reset page when filter changes
  useEffect(() => { setPage(1); }, [search, countryFilter]);

  const cW = typeof window !== "undefined" ? Math.min(420, window.innerWidth - 60) : 340;

  // ─── Styles ──────────────────────────────────────────────────────────────
  const cs = {
    app: { fontFamily: "'Outfit',system-ui,sans-serif", background: "linear-gradient(170deg,#040a14 0%,#0a1628 50%,#0d1a30 100%)", minHeight: "100vh", color: "#e2e8f0", position: "relative" },
    bar: { position: "sticky", top: 0, zIndex: 20, background: "rgba(4,10,20,0.88)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
    logo: { display: "flex", alignItems: "center", gap: 8, cursor: "pointer", flexShrink: 0 },
    logoTxt: { fontSize: 20, fontWeight: 800, background: "linear-gradient(135deg,#38bdf8,#818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
    nav: { display: "flex", gap: 4, marginLeft: "auto", alignItems: "center", flexWrap: "wrap" },
    navBtn: a => ({ padding: "7px 16px", borderRadius: 10, border: "none", background: a ? "rgba(56,189,248,0.12)" : "transparent", color: a ? "#38bdf8" : "#94a3b8", cursor: "pointer", fontSize: 13, fontWeight: 600 }),
    pg: { maxWidth: 1000, margin: "0 auto", padding: "20px 14px 80px", position: "relative", zIndex: 1 },
    sWrap: { position: "relative", marginBottom: 16 },
    sIn: { width: "100%", padding: "13px 16px 13px 44px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.04)", color: "#e2e8f0", fontSize: 15, outline: "none", boxSizing: "border-box" },
    sIc: { position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#64748b" },
    chip: a => ({ padding: "6px 14px", borderRadius: 18, border: a ? "1px solid rgba(56,189,248,0.35)" : "1px solid rgba(255,255,255,0.07)", background: a ? "rgba(56,189,248,0.1)" : "rgba(255,255,255,0.02)", color: a ? "#38bdf8" : "#94a3b8", cursor: "pointer", fontSize: 12, fontWeight: 500, whiteSpace: "nowrap" }),
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", gap: 14 },
    card: { background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 14, padding: 18, cursor: "pointer", transition: "all .2s" },
    btn: p => ({ padding: "11px 24px", borderRadius: 11, border: "none", background: p ? "linear-gradient(135deg,#38bdf8,#818cf8)" : "rgba(255,255,255,0.05)", color: p ? "#040a14" : "#e2e8f0", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }),
    back: { display: "inline-flex", alignItems: "center", gap: 4, color: "#64748b", cursor: "pointer", fontSize: 13, fontWeight: 500, marginBottom: 18, background: "none", border: "none", padding: 0 },
    secTitle: { fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14, marginTop: 24 },
    diffBar: { display: "flex", height: 5, borderRadius: 3, overflow: "hidden", marginTop: 12 },
  };

  // ─── Resort Card ─────────────────────────────────────────────────────────
  const ResortCard = ({ r }) => (
    <div style={cs.card} onClick={() => { setSelResort(r); setView("resort-detail"); }}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.borderColor="rgba(56,189,248,0.15)";e.currentTarget.style.boxShadow="0 6px 24px rgba(56,189,248,0.06)";}}
      onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.borderColor="rgba(255,255,255,0.05)";e.currentTarget.style.boxShadow="none";}}>
      <div style={{fontSize:16,fontWeight:700,color:"#f1f5f9",marginBottom:3}}>{r.name}</div>
      <div style={{fontSize:12,color:"#64748b",display:"flex",alignItems:"center",gap:4,marginBottom:12}}><PinIcon/> {r.loc}, {COUNTRY_FLAGS[r.country]} {COUNTRY_MAP[r.country]}</div>
      <div style={{display:"flex",gap:8}}>
        {[["Trails",r.trails],["Vert",`${r.vert}m`],["Lifts",r.lifts]].map(([l,v])=>(
          <div key={l} style={{flex:1,background:"rgba(255,255,255,0.03)",borderRadius:8,padding:"8px 4px",textAlign:"center"}}>
            <div style={{fontSize:16,fontWeight:700,color:"#f1f5f9"}}>{v}</div>
            <div style={{fontSize:9,color:"#64748b",textTransform:"uppercase",letterSpacing:".5px",marginTop:2}}>{l}</div>
          </div>
        ))}
      </div>
      <div style={cs.diffBar}><div style={{width:`${r.diff.g}%`,background:"#22c55e"}}/><div style={{width:`${r.diff.b}%`,background:"#3b82f6"}}/><div style={{width:`${r.diff.k}%`,background:"#1e293b"}}/></div>
    </div>
  );

  // ─── Session Card ────────────────────────────────────────────────────────
  const SessionCard = ({ s }) => (
    <div style={{...cs.card,marginBottom:10}} onClick={()=>{setSelSession(s);setView("session-detail");}}
      onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(56,189,248,0.15)"}
      onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(255,255,255,0.05)"}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <div style={{fontSize:15,fontWeight:700,color:"#f1f5f9"}}>{s.resort}</div>
          <div style={{fontSize:12,color:"#64748b",marginTop:2}}>{new Date(s.date).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"})}</div>
        </div>
        <button style={{background:"rgba(239,68,68,0.1)",border:"none",borderRadius:8,padding:"5px 7px",cursor:"pointer",color:"#ef4444"}}
          onClick={e=>{e.stopPropagation();deleteSession(s.id);}}><TrashIcon/></button>
      </div>
      <div style={{display:"flex",gap:14,marginTop:12,fontSize:12,color:"#94a3b8",flexWrap:"wrap"}}>
        <span>⏱ {fmt(s.duration)}</span>
        <span>📏 {(s.stats.dist/1000).toFixed(1)} km</span>
        <span>⚡ {s.stats.mxSpd.toFixed(0)} km/h max</span>
        <span>📐 ↓{Math.round(s.stats.eL)}m</span>
      </div>
    </div>
  );

  // ─── VIEWS ─────────────────────────────────────────────────────────────────
  const Resorts = () => {
    const visCountries = showAllCountries ? COUNTRIES_SORTED : COUNTRIES_SORTED.slice(0, 8);
    return (
      <div style={cs.pg}>
        <div style={{marginBottom:22}}>
          <h1 style={{fontSize:26,fontWeight:800,margin:0}}>Explore Resorts</h1>
          <p style={{color:"#64748b",margin:"4px 0 0",fontSize:14}}>{RESORTS.length} ski resorts across {COUNTRIES_SORTED.length} countries</p>
        </div>
        <div style={cs.sWrap}><div style={cs.sIc}><SearchIcon/></div><input style={cs.sIn} placeholder="Search resorts, regions, or countries..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
        <div style={{display:"flex",gap:6,marginBottom:20,flexWrap:"wrap",alignItems:"center"}}>
          <button style={cs.chip(countryFilter==="All")} onClick={()=>setCF("All")}>All</button>
          {visCountries.map(c=><button key={c} style={cs.chip(countryFilter===c)} onClick={()=>setCF(c)}>{COUNTRY_FLAGS[c]} {COUNTRY_MAP[c]}</button>)}
          {!showAllCountries && COUNTRIES_SORTED.length>8 && <button style={{...cs.chip(false),color:"#38bdf8",borderColor:"rgba(56,189,248,0.2)"}} onClick={()=>setShowAll(true)}>+{COUNTRIES_SORTED.length-8} more</button>}
          {showAllCountries && <button style={{...cs.chip(false),color:"#38bdf8"}} onClick={()=>setShowAll(false)}>Show less</button>}
        </div>
        {filtered.length===0 ? (
          <div style={{textAlign:"center",padding:"50px 20px",color:"#475569"}}><MtnIcon size={48}/><p style={{marginTop:10}}>No resorts match your search</p></div>
        ) : (
          <>
            <div style={{fontSize:13,color:"#64748b",marginBottom:12}}>{filtered.length} resort{filtered.length!==1?"s":""} found {totalPages>1 && `· Page ${page} of ${totalPages}`}</div>
            <div style={cs.grid}>{paged.map(r=><ResortCard key={r.id} r={r}/>)}</div>
            {totalPages > 1 && (
              <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:24,alignItems:"center"}}>
                <button style={{...cs.btn(false),padding:"8px 14px",fontSize:13}} disabled={page===1} onClick={()=>setPage(p=>p-1)}>← Prev</button>
                <span style={{fontSize:13,color:"#64748b"}}>{page} / {totalPages}</span>
                <button style={{...cs.btn(false),padding:"8px 14px",fontSize:13}} disabled={page===totalPages} onClick={()=>setPage(p=>p+1)}>Next →</button>
              </div>
            )}
          </>
        )}
      </div>
    );
  };

  const ResortDetail = () => {
    if(!selResort) return null;
    const r = selResort;
    return (
      <div style={cs.pg}>
        <button style={cs.back} onClick={()=>setView("resorts")}><BackIcon/> Back</button>
        <div style={{background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.05)",borderRadius:18,padding:24}}>
          <h1 style={{fontSize:28,fontWeight:800,margin:0}}>{r.name}</h1>
          <div style={{display:"flex",alignItems:"center",gap:5,color:"#64748b",marginTop:4,fontSize:14}}><PinIcon/> {r.loc}, {COUNTRY_FLAGS[r.country]} {COUNTRY_MAP[r.country]}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(110px,1fr))",gap:10,marginTop:22}}>
            {[["Trails",r.trails],["Vertical",`${r.vert}m`],["Lifts",r.lifts],["Base",`${r.base}m`],["Peak",`${r.peak}m`]].map(([l,v])=>(
              <div key={l} style={{background:"rgba(255,255,255,0.03)",borderRadius:10,padding:"12px 10px",textAlign:"center"}}>
                <div style={{fontSize:22,fontWeight:800,color:"#f1f5f9"}}>{v}</div>
                <div style={{fontSize:10,color:"#64748b",textTransform:"uppercase",letterSpacing:".5px",marginTop:3}}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:18}}>
            <div style={{fontSize:11,color:"#64748b",marginBottom:6,fontWeight:600,textTransform:"uppercase",letterSpacing:".5px"}}>Trail Difficulty</div>
            <div style={{...cs.diffBar,height:8}}>
              <div style={{width:`${r.diff.g}%`,background:"#22c55e"}}/><div style={{width:`${r.diff.b}%`,background:"#3b82f6"}}/><div style={{width:`${r.diff.k}%`,background:"#1e293b"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:5,fontSize:11,color:"#64748b"}}>
              <span>🟢 {r.diff.g}%</span><span>🔵 {r.diff.b}%</span><span>⚫ {r.diff.k}%</span>
            </div>
          </div>
          <button style={{...cs.btn(true),marginTop:22,width:"100%",justifyContent:"center"}} onClick={()=>startRec(r)}><PlayIcon/> Start Recording Session</button>
        </div>
        {sessions.filter(s=>s.resort===r.name).length>0 && (
          <><div style={cs.secTitle}>Your Sessions at {r.name}</div>{sessions.filter(s=>s.resort===r.name).map(s=><SessionCard key={s.id} s={s}/>)}</>
        )}
      </div>
    );
  };

  const Recording = () => {
    const stats = gpsPoints.length>1?calcStats(gpsPoints):null;
    const spd = gpsPoints.length>0?((gpsPoints[gpsPoints.length-1].speed||0)*3.6).toFixed(1):"0.0";
    const alt = gpsPoints.length>0?Math.round(gpsPoints[gpsPoints.length-1].alt||0):0;
    return (
      <div style={cs.pg}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:6}}>
            {!paused && <div style={{width:11,height:11,borderRadius:"50%",background:"#ef4444",animation:"pulse 1.5s ease infinite"}}/>}
            <span style={{fontSize:13,fontWeight:700,color:paused?"#f59e0b":"#ef4444",textTransform:"uppercase",letterSpacing:"1px"}}>{paused?"Paused":"Recording"}</span>
          </div>
          <div style={{fontSize:12,color:"#64748b"}}>{recResort?.name||"Free Ride"}</div>
        </div>
        <div style={{textAlign:"center",marginBottom:0}}>
          <div style={{fontSize:52,fontWeight:800,color:"#f1f5f9",fontVariantNumeric:"tabular-nums"}}>{fmt(elapsed)}</div>
          <div style={{fontSize:11,color:"#64748b",textTransform:"uppercase",letterSpacing:".5px",marginTop:4}}>Duration</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:20}}>
          {[[spd,"km/h","#38bdf8"],[alt,"Altitude (m)","#a78bfa"],[stats?(stats.dist/1000).toFixed(2):"0.00","Distance (km)","#34d399"],[gpsPoints.length,"GPS Points","#fb923c"]].map(([v,l,c])=>(
            <div key={l} style={{background:"rgba(255,255,255,0.025)",borderRadius:12,padding:16,textAlign:"center"}}>
              <div style={{fontSize:26,fontWeight:800,color:c}}>{v}</div>
              <div style={{fontSize:10,color:"#64748b",textTransform:"uppercase"}}>{l}</div>
            </div>
          ))}
        </div>
        {gpsPoints.length>1 && <div style={{marginTop:16,display:"flex",justifyContent:"center"}}><TrailMap points={gpsPoints} w={cW} h={180}/></div>}
        {gpsErr && <div style={{marginTop:14,padding:"9px 14px",background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.15)",borderRadius:10,color:"#fca5a5",fontSize:12,textAlign:"center"}}>{gpsErr}</div>}
        <div style={{display:"flex",gap:10,marginTop:24,justifyContent:"center"}}>
          {!paused ? <button style={cs.btn(false)} onClick={pauseRec}><PauseIcon/> Pause</button> : <button style={cs.btn(true)} onClick={resumeRec}><PlayIcon/> Resume</button>}
          <button style={{...cs.btn(false),background:"rgba(239,68,68,0.12)",color:"#fca5a5"}} onClick={stopRec}><StopIcon/> Stop & Save</button>
        </div>
        <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.15)}} @keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  };

  const Sessions = () => (
    <div style={cs.pg}>
      <h1 style={{fontSize:26,fontWeight:800,margin:"0 0 4px"}}>My Sessions</h1>
      <p style={{color:"#64748b",fontSize:14,margin:"0 0 10px"}}>{sessions.length} recorded · Stored in browser storage</p>
      {!sessionsLoaded ? <div style={{textAlign:"center",padding:40}}><LoaderIcon/><p style={{color:"#64748b",marginTop:10,fontSize:13}}>Loading sessions...</p></div>
       : sessions.length===0 ? (
        <div style={{textAlign:"center",padding:"50px 20px",color:"#475569"}}>
          <MtnIcon size={48}/><p style={{marginTop:10,fontSize:15,fontWeight:600}}>No sessions yet</p>
          <p style={{fontSize:13,color:"#475569"}}>Pick a resort and start recording!</p>
          <button style={{...cs.btn(true),marginTop:14}} onClick={()=>setView("resorts")}>Browse Resorts</button>
        </div>
      ) : sessions.map(s=><SessionCard key={s.id} s={s}/>)}
    </div>
  );

  const SessionDetail = () => {
    if(!selSession)return null;
    const s=selSession, st=s.stats;
    return (
      <div style={cs.pg}>
        <button style={cs.back} onClick={()=>setView("sessions")}><BackIcon/> Back</button>
        <div style={{background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.05)",borderRadius:18,padding:24}}>
          <h1 style={{fontSize:24,fontWeight:800,margin:0}}>{s.resort}</h1>
          <div style={{fontSize:13,color:"#64748b",marginTop:3}}>{new Date(s.date).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(95px,1fr))",gap:10,marginTop:20}}>
            {[["Duration",fmt(s.duration),"#f1f5f9"],["Distance",`${(st.dist/1000).toFixed(2)} km`,"#38bdf8"],["Max Speed",`${st.mxSpd.toFixed(1)} km/h`,"#ef4444"],["Avg Speed",`${st.avgSpd.toFixed(1)} km/h`,"#fb923c"],["Elev Gain",`${Math.round(st.eG)}m`,"#22c55e"],["Elev Loss",`${Math.round(st.eL)}m`,"#a78bfa"]].map(([l,v,c])=>(
              <div key={l} style={{background:"rgba(255,255,255,0.03)",borderRadius:10,padding:"12px 8px",textAlign:"center"}}>
                <div style={{fontSize:18,fontWeight:800,color:c}}>{v}</div>
                <div style={{fontSize:9,color:"#64748b",textTransform:"uppercase",letterSpacing:".5px",marginTop:3}}>{l}</div>
              </div>
            ))}
          </div>
          <div style={cs.secTitle}>Trail Map</div>
          <div style={{display:"flex",justifyContent:"center"}}><TrailMap points={s.points} w={cW} h={240}/></div>
          <div style={cs.secTitle}>Elevation Profile</div>
          <div style={{display:"flex",justifyContent:"center"}}><ElevProfile points={s.points} w={cW} h={120}/></div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:11,color:"#64748b"}}><span>Peak: {Math.round(st.mxE)}m</span><span>Low: {Math.round(st.mnE)}m</span></div>
        </div>
      </div>
    );
  };

  return (
    <div style={cs.app}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
      <Snow/>
      <div style={cs.bar}>
        <div style={cs.logo} onClick={()=>{setView("resorts");setSearch("");setCF("All");}}>
          <span style={{fontSize:20}}>⛷️</span>
          <span style={cs.logoTxt}>SlopeTracker</span>
        </div>
        <div style={cs.nav}>
          <button style={cs.navBtn(view==="resorts"||view==="resort-detail")} onClick={()=>setView("resorts")}>Resorts</button>
          <button style={cs.navBtn(view==="sessions"||view==="session-detail")} onClick={()=>setView("sessions")}>
            Sessions{sessions.length>0&&` (${sessions.length})`}
          </button>
          {!recording && <button style={{...cs.btn(true),padding:"7px 16px",fontSize:12}} onClick={()=>startRec(null)}><PlayIcon/> Record</button>}
        </div>
      </div>
      {view==="resorts"&&<Resorts/>}
      {view==="resort-detail"&&<ResortDetail/>}
      {view==="record"&&<Recording/>}
      {view==="sessions"&&<Sessions/>}
      {view==="session-detail"&&<SessionDetail/>}
      <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
