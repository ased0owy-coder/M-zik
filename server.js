require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let telegramConfig = {
  botToken: '8393056311:AAFt59-K_zNODBR8vz8X67xfjlxQh8HtE6M',
  chatId: '8278524493'
};

const games = {
  "pubgmobile": {
    "name": "PUBG Mobile",
    "icon": "https://m.media-amazon.com/images/I/719hUfC48vL.png",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_0",
        "amount": "باقة المبتدئين - 60 UC",
        "description": "انطلق في رحلتك الآن! (هدية 5 UC إضافية عند الدفع بـ USDT)",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_1",
        "amount": "باقة المحترفين - 325 UC",
        "description": "احصل على الشدات فوراً وارفع تقييمك اليوم! (هدية 20 UC إضافية عند الدفع بـ USDT)",
        "price": 3.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_2",
        "amount": "باقة النخبة - 660 UC",
        "description": "الأكثر مبيعاً! فعل الرويال باس الآن. (هدية 50 UC إضافية عند الدفع بـ USDT)",
        "price": 7.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_3",
        "amount": "باقة الأساطير - 1800 UC",
        "description": "وفر أكثر مع هذه الباقة العملاقة. (هدية 150 UC إضافية عند الدفع بـ USDT)",
        "price": 20.99,
        "currency": "USD"
      }
    ]
  },
  "freefire": {
    "name": "Free Fire",
    "icon": "https://play-lh.googleusercontent.com/9G_0vAnbeS-zIuAnN9-AnI2S_EisV-u9Z8Vv6Z6Z5Z-Z-Z-Z-Z-Z-Z-Z-Z-Z-Z-Z",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_0",
        "amount": "باقة المبتدئين - 100 Diamond",
        "description": "اشحن جواهرك الآن وتميز في الساحة! (هدية 10 جواهر إضافية عند الدفع بـ USDT)",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_1",
        "amount": "باقة المحترفين - 310 Diamond",
        "description": "احصل على سكناتك المفضلة اليوم! (هدية 30 جوهرة إضافية عند الدفع بـ USDT)",
        "price": 2.49,
        "currency": "USD"
      },
      {
        "id": "freefire_2",
        "amount": "باقة النخبة - 520 Diamond",
        "description": "أفضل قيمة مقابل السعر! (هدية 50 جوهرة إضافية عند الدفع بـ USDT)",
        "price": 4.49,
        "currency": "USD"
      }
    ]
  },
  "highrise": {
    "name": "Highrise",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox": {
    "name": "Roblox",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite": {
    "name": "Fortnite",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile": {
    "name": "Call of Duty Mobile",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact": {
    "name": "Genshin Impact",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends": {
    "name": "Mobile Legends",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends": {
    "name": "League of Legends",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant": {
    "name": "Valorant",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans": {
    "name": "Clash of Clans",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile": {
    "name": "Apex Legends Mobile",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft": {
    "name": "Minecraft",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars": {
    "name": "Brawl Stars",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale": {
    "name": "Clash Royale",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24": {
    "name": "EA FC 24",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok": {
    "name": "TikTok",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet": {
    "name": "Steam Wallet",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore": {
    "name": "PlayStation Store",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard": {
    "name": "Xbox Gift Card",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop": {
    "name": "Nintendo eShop",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_21": {
    "name": "PUBG Mobile 2",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_21_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_21_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_21_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_21_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_21_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_21_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_22": {
    "name": "Free Fire 2",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_22_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_22_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_22_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_22_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_22_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_22_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_23": {
    "name": "Highrise 2",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_23_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_23_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_23_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_23_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_23_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_23_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_24": {
    "name": "Roblox 2",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_24_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_24_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_24_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_24_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_24_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_25": {
    "name": "Fortnite 2",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_25_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_25_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_25_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_25_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_26": {
    "name": "Call of Duty Mobile 2",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_26_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_26_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_26_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_26_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_26_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_26_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_27": {
    "name": "Genshin Impact 2",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_27_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_27_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_27_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_27_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_27_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_27_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_28": {
    "name": "Mobile Legends 2",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_28_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_28_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_28_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_28_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_28_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_28_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_29": {
    "name": "League of Legends 2",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_29_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_29_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_29_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_29_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_29_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_30": {
    "name": "Valorant 2",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_30_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_30_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_30_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_30_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_30_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_30_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_31": {
    "name": "Clash of Clans 2",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_31_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_31_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_31_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_31_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_31_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_32": {
    "name": "Apex Legends Mobile 2",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_32_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_32_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_32_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_32_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_33": {
    "name": "Minecraft 2",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_33_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_33_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_33_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_33_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_33_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_34": {
    "name": "Brawl Stars 2",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_34_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_34_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_34_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_34_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_34_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_34_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_35": {
    "name": "Clash Royale 2",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_35_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_35_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_35_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_35_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_35_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_35_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_36": {
    "name": "EA FC 24 2",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_36_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_36_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_36_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_36_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_36_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_37": {
    "name": "TikTok 2",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_37_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_37_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_37_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_37_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_37_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_37_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_38": {
    "name": "Steam Wallet 2",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_38_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_38_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_38_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_38_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_38_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_39": {
    "name": "PlayStation Store 2",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_39_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_39_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_39_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_39_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_40": {
    "name": "Xbox Gift Card 2",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_40_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_40_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_40_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_40_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_41": {
    "name": "Nintendo eShop 2",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_41_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_41_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_41_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_42": {
    "name": "PUBG Mobile 3",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_42_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_42_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_42_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_42_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_42_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_42_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_43": {
    "name": "Free Fire 3",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_43_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_43_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_43_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_43_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_43_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_43_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_44": {
    "name": "Highrise 3",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_44_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_44_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_44_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_44_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_44_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_44_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_45": {
    "name": "Roblox 3",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_45_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_45_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_45_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_45_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_45_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_46": {
    "name": "Fortnite 3",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_46_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_46_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_46_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_46_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_47": {
    "name": "Call of Duty Mobile 3",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_47_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_47_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_47_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_47_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_47_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_47_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_48": {
    "name": "Genshin Impact 3",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_48_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_48_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_48_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_48_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_48_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_48_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_49": {
    "name": "Mobile Legends 3",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_49_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_49_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_49_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_49_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_49_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_49_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_50": {
    "name": "League of Legends 3",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_50_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_50_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_50_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_50_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_50_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_51": {
    "name": "Valorant 3",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_51_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_51_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_51_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_51_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_51_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_51_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_52": {
    "name": "Clash of Clans 3",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_52_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_52_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_52_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_52_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_52_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_53": {
    "name": "Apex Legends Mobile 3",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_53_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_53_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_53_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_53_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_54": {
    "name": "Minecraft 3",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_54_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_54_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_54_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_54_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_54_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_55": {
    "name": "Brawl Stars 3",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_55_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_55_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_55_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_55_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_55_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_55_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_56": {
    "name": "Clash Royale 3",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_56_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_56_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_56_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_56_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_56_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_56_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_57": {
    "name": "EA FC 24 3",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_57_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_57_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_57_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_57_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_57_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_58": {
    "name": "TikTok 3",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_58_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_58_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_58_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_58_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_58_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_58_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_59": {
    "name": "Steam Wallet 3",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_59_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_59_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_59_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_59_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_59_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_60": {
    "name": "PlayStation Store 3",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_60_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_60_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_60_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_60_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_61": {
    "name": "Xbox Gift Card 3",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_61_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_61_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_61_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_61_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_62": {
    "name": "Nintendo eShop 3",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_62_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_62_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_62_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_63": {
    "name": "PUBG Mobile 4",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_63_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_63_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_63_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_63_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_63_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_63_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_64": {
    "name": "Free Fire 4",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_64_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_64_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_64_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_64_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_64_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_64_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_65": {
    "name": "Highrise 4",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_65_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_65_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_65_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_65_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_65_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_65_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_66": {
    "name": "Roblox 4",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_66_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_66_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_66_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_66_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_66_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_67": {
    "name": "Fortnite 4",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_67_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_67_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_67_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_67_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_68": {
    "name": "Call of Duty Mobile 4",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_68_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_68_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_68_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_68_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_68_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_68_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_69": {
    "name": "Genshin Impact 4",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_69_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_69_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_69_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_69_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_69_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_69_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_70": {
    "name": "Mobile Legends 4",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_70_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_70_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_70_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_70_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_70_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_70_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_71": {
    "name": "League of Legends 4",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_71_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_71_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_71_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_71_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_71_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_72": {
    "name": "Valorant 4",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_72_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_72_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_72_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_72_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_72_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_72_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_73": {
    "name": "Clash of Clans 4",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_73_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_73_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_73_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_73_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_73_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_74": {
    "name": "Apex Legends Mobile 4",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_74_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_74_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_74_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_74_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_75": {
    "name": "Minecraft 4",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_75_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_75_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_75_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_75_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_75_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_76": {
    "name": "Brawl Stars 4",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_76_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_76_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_76_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_76_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_76_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_76_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_77": {
    "name": "Clash Royale 4",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_77_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_77_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_77_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_77_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_77_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_77_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_78": {
    "name": "EA FC 24 4",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_78_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_78_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_78_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_78_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_78_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_79": {
    "name": "TikTok 4",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_79_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_79_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_79_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_79_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_79_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_79_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_80": {
    "name": "Steam Wallet 4",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_80_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_80_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_80_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_80_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_80_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_81": {
    "name": "PlayStation Store 4",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_81_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_81_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_81_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_81_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_82": {
    "name": "Xbox Gift Card 4",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_82_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_82_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_82_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_82_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_83": {
    "name": "Nintendo eShop 4",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_83_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_83_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_83_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_84": {
    "name": "PUBG Mobile 5",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_84_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_84_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_84_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_84_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_84_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_84_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_85": {
    "name": "Free Fire 5",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_85_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_85_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_85_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_85_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_85_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_85_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_86": {
    "name": "Highrise 5",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_86_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_86_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_86_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_86_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_86_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_86_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_87": {
    "name": "Roblox 5",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_87_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_87_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_87_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_87_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_87_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_88": {
    "name": "Fortnite 5",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_88_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_88_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_88_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_88_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_89": {
    "name": "Call of Duty Mobile 5",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_89_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_89_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_89_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_89_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_89_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_89_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_90": {
    "name": "Genshin Impact 5",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_90_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_90_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_90_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_90_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_90_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_90_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_91": {
    "name": "Mobile Legends 5",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_91_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_91_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_91_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_91_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_91_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_91_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_92": {
    "name": "League of Legends 5",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_92_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_92_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_92_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_92_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_92_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_93": {
    "name": "Valorant 5",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_93_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_93_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_93_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_93_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_93_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_93_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_94": {
    "name": "Clash of Clans 5",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_94_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_94_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_94_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_94_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_94_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_95": {
    "name": "Apex Legends Mobile 5",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_95_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_95_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_95_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_95_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_96": {
    "name": "Minecraft 5",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_96_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_96_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_96_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_96_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_96_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_97": {
    "name": "Brawl Stars 5",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_97_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_97_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_97_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_97_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_97_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_97_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_98": {
    "name": "Clash Royale 5",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_98_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_98_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_98_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_98_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_98_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_98_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_99": {
    "name": "EA FC 24 5",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_99_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_99_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_99_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_99_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_99_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_100": {
    "name": "TikTok 5",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_100_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_100_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_100_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_100_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_100_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_100_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_101": {
    "name": "Steam Wallet 5",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_101_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_101_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_101_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_101_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_101_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_102": {
    "name": "PlayStation Store 5",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_102_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_102_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_102_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_102_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_103": {
    "name": "Xbox Gift Card 5",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_103_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_103_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_103_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_103_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_104": {
    "name": "Nintendo eShop 5",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_104_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_104_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_104_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_105": {
    "name": "PUBG Mobile 6",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_105_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_105_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_105_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_105_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_105_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_105_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_106": {
    "name": "Free Fire 6",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_106_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_106_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_106_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_106_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_106_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_106_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_107": {
    "name": "Highrise 6",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_107_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_107_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_107_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_107_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_107_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_107_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_108": {
    "name": "Roblox 6",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_108_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_108_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_108_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_108_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_108_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_109": {
    "name": "Fortnite 6",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_109_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_109_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_109_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_109_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_110": {
    "name": "Call of Duty Mobile 6",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_110_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_110_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_110_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_110_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_110_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_110_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_111": {
    "name": "Genshin Impact 6",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_111_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_111_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_111_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_111_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_111_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_111_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_112": {
    "name": "Mobile Legends 6",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_112_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_112_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_112_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_112_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_112_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_112_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_113": {
    "name": "League of Legends 6",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_113_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_113_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_113_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_113_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_113_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_114": {
    "name": "Valorant 6",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_114_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_114_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_114_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_114_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_114_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_114_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_115": {
    "name": "Clash of Clans 6",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_115_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_115_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_115_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_115_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_115_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_116": {
    "name": "Apex Legends Mobile 6",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_116_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_116_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_116_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_116_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_117": {
    "name": "Minecraft 6",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_117_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_117_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_117_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_117_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_117_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_118": {
    "name": "Brawl Stars 6",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_118_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_118_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_118_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_118_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_118_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_118_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_119": {
    "name": "Clash Royale 6",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_119_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_119_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_119_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_119_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_119_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_119_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_120": {
    "name": "EA FC 24 6",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_120_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_120_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_120_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_120_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_120_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_121": {
    "name": "TikTok 6",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_121_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_121_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_121_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_121_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_121_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_121_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_122": {
    "name": "Steam Wallet 6",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_122_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_122_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_122_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_122_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_122_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_123": {
    "name": "PlayStation Store 6",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_123_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_123_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_123_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_123_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_124": {
    "name": "Xbox Gift Card 6",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_124_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_124_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_124_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_124_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_125": {
    "name": "Nintendo eShop 6",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_125_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_125_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_125_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_126": {
    "name": "PUBG Mobile 7",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_126_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_126_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_126_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_126_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_126_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_126_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_127": {
    "name": "Free Fire 7",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_127_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_127_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_127_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_127_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_127_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_127_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_128": {
    "name": "Highrise 7",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_128_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_128_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_128_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_128_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_128_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_128_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_129": {
    "name": "Roblox 7",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_129_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_129_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_129_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_129_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_129_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_130": {
    "name": "Fortnite 7",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_130_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_130_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_130_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_130_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_131": {
    "name": "Call of Duty Mobile 7",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_131_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_131_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_131_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_131_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_131_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_131_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_132": {
    "name": "Genshin Impact 7",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_132_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_132_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_132_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_132_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_132_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_132_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_133": {
    "name": "Mobile Legends 7",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_133_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_133_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_133_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_133_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_133_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_133_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_134": {
    "name": "League of Legends 7",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_134_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_134_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_134_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_134_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_134_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_135": {
    "name": "Valorant 7",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_135_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_135_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_135_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_135_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_135_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_135_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_136": {
    "name": "Clash of Clans 7",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_136_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_136_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_136_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_136_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_136_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_137": {
    "name": "Apex Legends Mobile 7",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_137_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_137_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_137_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_137_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_138": {
    "name": "Minecraft 7",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_138_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_138_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_138_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_138_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_138_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_139": {
    "name": "Brawl Stars 7",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_139_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_139_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_139_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_139_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_139_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_139_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_140": {
    "name": "Clash Royale 7",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_140_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_140_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_140_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_140_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_140_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_140_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_141": {
    "name": "EA FC 24 7",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_141_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_141_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_141_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_141_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_141_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_142": {
    "name": "TikTok 7",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_142_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_142_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_142_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_142_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_142_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_142_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_143": {
    "name": "Steam Wallet 7",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_143_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_143_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_143_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_143_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_143_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_144": {
    "name": "PlayStation Store 7",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_144_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_144_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_144_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_144_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_145": {
    "name": "Xbox Gift Card 7",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_145_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_145_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_145_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_145_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_146": {
    "name": "Nintendo eShop 7",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_146_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_146_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_146_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_147": {
    "name": "PUBG Mobile 8",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_147_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_147_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_147_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_147_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_147_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_147_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_148": {
    "name": "Free Fire 8",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_148_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_148_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_148_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_148_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_148_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_148_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_149": {
    "name": "Highrise 8",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_149_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_149_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_149_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_149_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_149_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_149_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_150": {
    "name": "Roblox 8",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_150_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_150_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_150_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_150_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_150_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_151": {
    "name": "Fortnite 8",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_151_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_151_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_151_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_151_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_152": {
    "name": "Call of Duty Mobile 8",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_152_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_152_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_152_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_152_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_152_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_152_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_153": {
    "name": "Genshin Impact 8",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_153_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_153_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_153_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_153_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_153_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_153_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_154": {
    "name": "Mobile Legends 8",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_154_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_154_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_154_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_154_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_154_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_154_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_155": {
    "name": "League of Legends 8",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_155_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_155_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_155_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_155_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_155_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_156": {
    "name": "Valorant 8",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_156_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_156_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_156_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_156_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_156_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_156_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_157": {
    "name": "Clash of Clans 8",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_157_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_157_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_157_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_157_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_157_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_158": {
    "name": "Apex Legends Mobile 8",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_158_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_158_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_158_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_158_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_159": {
    "name": "Minecraft 8",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_159_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_159_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_159_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_159_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_159_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_160": {
    "name": "Brawl Stars 8",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_160_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_160_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_160_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_160_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_160_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_160_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_161": {
    "name": "Clash Royale 8",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_161_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_161_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_161_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_161_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_161_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_161_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_162": {
    "name": "EA FC 24 8",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_162_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_162_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_162_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_162_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_162_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_163": {
    "name": "TikTok 8",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_163_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_163_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_163_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_163_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_163_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_163_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_164": {
    "name": "Steam Wallet 8",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_164_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_164_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_164_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_164_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_164_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_165": {
    "name": "PlayStation Store 8",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_165_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_165_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_165_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_165_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_166": {
    "name": "Xbox Gift Card 8",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_166_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_166_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_166_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_166_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_167": {
    "name": "Nintendo eShop 8",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_167_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_167_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_167_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_168": {
    "name": "PUBG Mobile 9",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_168_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_168_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_168_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_168_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_168_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_168_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_169": {
    "name": "Free Fire 9",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_169_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_169_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_169_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_169_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_169_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_169_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_170": {
    "name": "Highrise 9",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_170_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_170_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_170_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_170_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_170_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_170_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_171": {
    "name": "Roblox 9",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_171_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_171_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_171_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_171_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_171_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_172": {
    "name": "Fortnite 9",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_172_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_172_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_172_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_172_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_173": {
    "name": "Call of Duty Mobile 9",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_173_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_173_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_173_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_173_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_173_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_173_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_174": {
    "name": "Genshin Impact 9",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_174_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_174_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_174_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_174_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_174_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_174_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_175": {
    "name": "Mobile Legends 9",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_175_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_175_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_175_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_175_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_175_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_175_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_176": {
    "name": "League of Legends 9",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_176_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_176_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_176_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_176_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_176_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_177": {
    "name": "Valorant 9",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_177_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_177_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_177_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_177_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_177_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_177_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_178": {
    "name": "Clash of Clans 9",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_178_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_178_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_178_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_178_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_178_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_179": {
    "name": "Apex Legends Mobile 9",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_179_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_179_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_179_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_179_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_180": {
    "name": "Minecraft 9",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_180_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_180_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_180_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_180_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_180_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_181": {
    "name": "Brawl Stars 9",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_181_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_181_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_181_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_181_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_181_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_181_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_182": {
    "name": "Clash Royale 9",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_182_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_182_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_182_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_182_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_182_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_182_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_183": {
    "name": "EA FC 24 9",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_183_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_183_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_183_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_183_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_183_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_184": {
    "name": "TikTok 9",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_184_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_184_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_184_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_184_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_184_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_184_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_185": {
    "name": "Steam Wallet 9",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_185_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_185_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_185_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_185_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_185_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_186": {
    "name": "PlayStation Store 9",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_186_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_186_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_186_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_186_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_187": {
    "name": "Xbox Gift Card 9",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_187_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_187_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_187_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_187_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_188": {
    "name": "Nintendo eShop 9",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_188_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_188_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_188_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_189": {
    "name": "PUBG Mobile 10",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_189_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_189_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_189_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_189_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_189_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_189_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_190": {
    "name": "Free Fire 10",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_190_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_190_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_190_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_190_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_190_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_190_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_191": {
    "name": "Highrise 10",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_191_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_191_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_191_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_191_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_191_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_191_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_192": {
    "name": "Roblox 10",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_192_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_192_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_192_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_192_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_192_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_193": {
    "name": "Fortnite 10",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_193_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_193_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_193_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_193_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_194": {
    "name": "Call of Duty Mobile 10",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_194_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_194_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_194_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_194_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_194_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_194_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_195": {
    "name": "Genshin Impact 10",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_195_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_195_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_195_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_195_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_195_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_195_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_196": {
    "name": "Mobile Legends 10",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_196_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_196_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_196_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_196_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_196_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_196_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_197": {
    "name": "League of Legends 10",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_197_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_197_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_197_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_197_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_197_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_198": {
    "name": "Valorant 10",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_198_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_198_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_198_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_198_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_198_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_198_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_199": {
    "name": "Clash of Clans 10",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_199_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_199_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_199_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_199_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_199_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_200": {
    "name": "Apex Legends Mobile 10",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_200_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_200_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_200_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_200_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_201": {
    "name": "Minecraft 10",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_201_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_201_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_201_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_201_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_201_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_202": {
    "name": "Brawl Stars 10",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_202_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_202_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_202_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_202_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_202_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_202_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_203": {
    "name": "Clash Royale 10",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_203_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_203_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_203_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_203_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_203_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_203_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_204": {
    "name": "EA FC 24 10",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_204_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_204_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_204_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_204_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_204_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_205": {
    "name": "TikTok 10",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_205_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_205_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_205_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_205_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_205_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_205_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_206": {
    "name": "Steam Wallet 10",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_206_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_206_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_206_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_206_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_206_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_207": {
    "name": "PlayStation Store 10",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_207_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_207_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_207_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_207_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_208": {
    "name": "Xbox Gift Card 10",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_208_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_208_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_208_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_208_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_209": {
    "name": "Nintendo eShop 10",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_209_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_209_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_209_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_210": {
    "name": "PUBG Mobile 11",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_210_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_210_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_210_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_210_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_210_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_210_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_211": {
    "name": "Free Fire 11",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_211_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_211_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_211_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_211_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_211_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_211_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_212": {
    "name": "Highrise 11",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_212_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_212_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_212_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_212_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_212_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_212_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_213": {
    "name": "Roblox 11",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_213_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_213_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_213_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_213_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_213_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_214": {
    "name": "Fortnite 11",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_214_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_214_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_214_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_214_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_215": {
    "name": "Call of Duty Mobile 11",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_215_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_215_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_215_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_215_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_215_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_215_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_216": {
    "name": "Genshin Impact 11",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_216_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_216_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_216_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_216_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_216_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_216_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_217": {
    "name": "Mobile Legends 11",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_217_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_217_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_217_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_217_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_217_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_217_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_218": {
    "name": "League of Legends 11",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_218_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_218_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_218_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_218_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_218_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_219": {
    "name": "Valorant 11",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_219_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_219_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_219_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_219_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_219_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_219_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_220": {
    "name": "Clash of Clans 11",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_220_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_220_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_220_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_220_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_220_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_221": {
    "name": "Apex Legends Mobile 11",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_221_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_221_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_221_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_221_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_222": {
    "name": "Minecraft 11",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_222_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_222_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_222_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_222_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_222_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_223": {
    "name": "Brawl Stars 11",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_223_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_223_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_223_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_223_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_223_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_223_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_224": {
    "name": "Clash Royale 11",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_224_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_224_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_224_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_224_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_224_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_224_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_225": {
    "name": "EA FC 24 11",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_225_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_225_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_225_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_225_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_225_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_226": {
    "name": "TikTok 11",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_226_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_226_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_226_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_226_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_226_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_226_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_227": {
    "name": "Steam Wallet 11",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_227_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_227_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_227_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_227_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_227_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_228": {
    "name": "PlayStation Store 11",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_228_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_228_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_228_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_228_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_229": {
    "name": "Xbox Gift Card 11",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_229_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_229_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_229_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_229_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_230": {
    "name": "Nintendo eShop 11",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_230_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_230_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_230_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_231": {
    "name": "PUBG Mobile 12",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_231_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_231_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_231_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_231_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_231_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_231_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_232": {
    "name": "Free Fire 12",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_232_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_232_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_232_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_232_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_232_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_232_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_233": {
    "name": "Highrise 12",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_233_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_233_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_233_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_233_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_233_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_233_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_234": {
    "name": "Roblox 12",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_234_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_234_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_234_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_234_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_234_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_235": {
    "name": "Fortnite 12",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_235_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_235_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_235_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_235_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_236": {
    "name": "Call of Duty Mobile 12",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_236_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_236_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_236_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_236_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_236_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_236_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_237": {
    "name": "Genshin Impact 12",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_237_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_237_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_237_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_237_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_237_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_237_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_238": {
    "name": "Mobile Legends 12",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_238_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_238_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_238_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_238_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_238_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_238_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_239": {
    "name": "League of Legends 12",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_239_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_239_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_239_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_239_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_239_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_240": {
    "name": "Valorant 12",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_240_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_240_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_240_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_240_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_240_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_240_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_241": {
    "name": "Clash of Clans 12",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_241_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_241_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_241_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_241_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_241_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_242": {
    "name": "Apex Legends Mobile 12",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_242_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_242_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_242_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_242_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_243": {
    "name": "Minecraft 12",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_243_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_243_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_243_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_243_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_243_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_244": {
    "name": "Brawl Stars 12",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_244_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_244_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_244_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_244_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_244_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_244_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_245": {
    "name": "Clash Royale 12",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_245_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_245_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_245_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_245_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_245_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_245_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_246": {
    "name": "EA FC 24 12",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_246_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_246_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_246_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_246_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_246_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_247": {
    "name": "TikTok 12",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_247_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_247_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_247_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_247_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_247_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_247_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_248": {
    "name": "Steam Wallet 12",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_248_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_248_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_248_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_248_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_248_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_249": {
    "name": "PlayStation Store 12",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_249_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_249_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_249_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_249_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_250": {
    "name": "Xbox Gift Card 12",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_250_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_250_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_250_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_250_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_251": {
    "name": "Nintendo eShop 12",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_251_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_251_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_251_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_252": {
    "name": "PUBG Mobile 13",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_252_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_252_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_252_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_252_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_252_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_252_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_253": {
    "name": "Free Fire 13",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_253_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_253_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_253_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_253_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_253_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_253_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_254": {
    "name": "Highrise 13",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_254_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_254_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_254_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_254_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_254_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_254_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_255": {
    "name": "Roblox 13",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_255_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_255_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_255_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_255_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_255_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_256": {
    "name": "Fortnite 13",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_256_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_256_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_256_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_256_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_257": {
    "name": "Call of Duty Mobile 13",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_257_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_257_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_257_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_257_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_257_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_257_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_258": {
    "name": "Genshin Impact 13",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_258_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_258_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_258_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_258_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_258_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_258_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_259": {
    "name": "Mobile Legends 13",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_259_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_259_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_259_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_259_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_259_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_259_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_260": {
    "name": "League of Legends 13",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_260_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_260_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_260_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_260_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_260_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_261": {
    "name": "Valorant 13",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_261_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_261_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_261_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_261_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_261_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_261_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_262": {
    "name": "Clash of Clans 13",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_262_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_262_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_262_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_262_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_262_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_263": {
    "name": "Apex Legends Mobile 13",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_263_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_263_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_263_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_263_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_264": {
    "name": "Minecraft 13",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_264_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_264_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_264_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_264_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_264_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_265": {
    "name": "Brawl Stars 13",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_265_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_265_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_265_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_265_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_265_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_265_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_266": {
    "name": "Clash Royale 13",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_266_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_266_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_266_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_266_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_266_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_266_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_267": {
    "name": "EA FC 24 13",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_267_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_267_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_267_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_267_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_267_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_268": {
    "name": "TikTok 13",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_268_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_268_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_268_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_268_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_268_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_268_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_269": {
    "name": "Steam Wallet 13",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_269_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_269_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_269_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_269_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_269_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_270": {
    "name": "PlayStation Store 13",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_270_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_270_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_270_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_270_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_271": {
    "name": "Xbox Gift Card 13",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_271_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_271_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_271_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_271_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_272": {
    "name": "Nintendo eShop 13",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_272_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_272_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_272_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_273": {
    "name": "PUBG Mobile 14",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_273_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_273_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_273_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_273_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_273_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_273_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_274": {
    "name": "Free Fire 14",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_274_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_274_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_274_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_274_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_274_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_274_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_275": {
    "name": "Highrise 14",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_275_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_275_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_275_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_275_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_275_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_275_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_276": {
    "name": "Roblox 14",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_276_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_276_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_276_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_276_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_276_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_277": {
    "name": "Fortnite 14",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_277_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_277_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_277_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_277_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_278": {
    "name": "Call of Duty Mobile 14",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_278_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_278_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_278_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_278_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_278_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_278_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_279": {
    "name": "Genshin Impact 14",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_279_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_279_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_279_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_279_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_279_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_279_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_280": {
    "name": "Mobile Legends 14",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_280_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_280_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_280_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_280_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_280_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_280_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_281": {
    "name": "League of Legends 14",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_281_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_281_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_281_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_281_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_281_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_282": {
    "name": "Valorant 14",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_282_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_282_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_282_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_282_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_282_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_282_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_283": {
    "name": "Clash of Clans 14",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_283_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_283_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_283_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_283_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_283_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_284": {
    "name": "Apex Legends Mobile 14",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_284_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_284_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_284_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_284_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_285": {
    "name": "Minecraft 14",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_285_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_285_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_285_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_285_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_285_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_286": {
    "name": "Brawl Stars 14",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_286_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_286_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_286_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_286_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_286_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_286_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_287": {
    "name": "Clash Royale 14",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_287_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_287_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_287_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_287_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_287_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_287_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_288": {
    "name": "EA FC 24 14",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_288_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_288_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_288_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_288_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_288_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_289": {
    "name": "TikTok 14",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_289_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_289_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_289_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_289_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_289_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_289_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_290": {
    "name": "Steam Wallet 14",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_290_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_290_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_290_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_290_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_290_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_291": {
    "name": "PlayStation Store 14",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_291_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_291_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_291_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_291_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_292": {
    "name": "Xbox Gift Card 14",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_292_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_292_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_292_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_292_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_293": {
    "name": "Nintendo eShop 14",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_293_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_293_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_293_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_294": {
    "name": "PUBG Mobile 15",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_294_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_294_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_294_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_294_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_294_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_294_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_295": {
    "name": "Free Fire 15",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_295_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_295_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_295_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_295_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_295_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_295_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_296": {
    "name": "Highrise 15",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_296_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_296_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_296_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_296_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_296_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_296_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_297": {
    "name": "Roblox 15",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_297_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_297_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_297_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_297_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_297_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_298": {
    "name": "Fortnite 15",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_298_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_298_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_298_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_298_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_299": {
    "name": "Call of Duty Mobile 15",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_299_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_299_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_299_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_299_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_299_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_299_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_300": {
    "name": "Genshin Impact 15",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_300_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_300_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_300_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_300_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_300_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_300_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_301": {
    "name": "Mobile Legends 15",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_301_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_301_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_301_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_301_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_301_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_301_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_302": {
    "name": "League of Legends 15",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_302_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_302_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_302_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_302_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_302_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_303": {
    "name": "Valorant 15",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_303_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_303_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_303_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_303_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_303_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_303_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_304": {
    "name": "Clash of Clans 15",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_304_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_304_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_304_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_304_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_304_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_305": {
    "name": "Apex Legends Mobile 15",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_305_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_305_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_305_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_305_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_306": {
    "name": "Minecraft 15",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_306_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_306_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_306_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_306_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_306_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_307": {
    "name": "Brawl Stars 15",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_307_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_307_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_307_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_307_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_307_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_307_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_308": {
    "name": "Clash Royale 15",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_308_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_308_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_308_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_308_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_308_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_308_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_309": {
    "name": "EA FC 24 15",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_309_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_309_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_309_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_309_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_309_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_310": {
    "name": "TikTok 15",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_310_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_310_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_310_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_310_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_310_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_310_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_311": {
    "name": "Steam Wallet 15",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_311_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_311_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_311_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_311_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_311_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_312": {
    "name": "PlayStation Store 15",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_312_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_312_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_312_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_312_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_313": {
    "name": "Xbox Gift Card 15",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_313_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_313_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_313_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_313_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_314": {
    "name": "Nintendo eShop 15",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_314_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_314_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_314_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_315": {
    "name": "PUBG Mobile 16",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_315_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_315_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_315_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_315_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_315_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_315_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_316": {
    "name": "Free Fire 16",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_316_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_316_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_316_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_316_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_316_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_316_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_317": {
    "name": "Highrise 16",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_317_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_317_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_317_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_317_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_317_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_317_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_318": {
    "name": "Roblox 16",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_318_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_318_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_318_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_318_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_318_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_319": {
    "name": "Fortnite 16",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_319_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_319_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_319_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_319_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_320": {
    "name": "Call of Duty Mobile 16",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_320_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_320_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_320_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_320_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_320_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_320_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_321": {
    "name": "Genshin Impact 16",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_321_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_321_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_321_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_321_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_321_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_321_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_322": {
    "name": "Mobile Legends 16",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_322_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_322_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_322_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_322_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_322_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_322_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_323": {
    "name": "League of Legends 16",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_323_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_323_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_323_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_323_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_323_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_324": {
    "name": "Valorant 16",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_324_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_324_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_324_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_324_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_324_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_324_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_325": {
    "name": "Clash of Clans 16",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_325_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_325_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_325_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_325_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_325_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_326": {
    "name": "Apex Legends Mobile 16",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_326_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_326_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_326_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_326_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_327": {
    "name": "Minecraft 16",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_327_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_327_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_327_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_327_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_327_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_328": {
    "name": "Brawl Stars 16",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_328_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_328_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_328_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_328_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_328_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_328_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_329": {
    "name": "Clash Royale 16",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_329_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_329_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_329_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_329_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_329_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_329_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_330": {
    "name": "EA FC 24 16",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_330_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_330_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_330_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_330_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_330_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_331": {
    "name": "TikTok 16",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_331_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_331_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_331_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_331_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_331_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_331_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_332": {
    "name": "Steam Wallet 16",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_332_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_332_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_332_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_332_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_332_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_333": {
    "name": "PlayStation Store 16",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_333_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_333_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_333_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_333_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_334": {
    "name": "Xbox Gift Card 16",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_334_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_334_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_334_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_334_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_335": {
    "name": "Nintendo eShop 16",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_335_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_335_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_335_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_336": {
    "name": "PUBG Mobile 17",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_336_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_336_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_336_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_336_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_336_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_336_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_337": {
    "name": "Free Fire 17",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_337_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_337_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_337_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_337_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_337_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_337_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_338": {
    "name": "Highrise 17",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_338_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_338_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_338_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_338_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_338_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_338_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_339": {
    "name": "Roblox 17",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_339_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_339_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_339_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_339_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_339_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_340": {
    "name": "Fortnite 17",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_340_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_340_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_340_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_340_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_341": {
    "name": "Call of Duty Mobile 17",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_341_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_341_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_341_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_341_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_341_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_341_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_342": {
    "name": "Genshin Impact 17",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_342_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_342_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_342_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_342_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_342_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_342_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_343": {
    "name": "Mobile Legends 17",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_343_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_343_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_343_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_343_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_343_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_343_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_344": {
    "name": "League of Legends 17",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_344_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_344_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_344_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_344_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_344_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_345": {
    "name": "Valorant 17",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_345_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_345_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_345_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_345_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_345_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_345_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_346": {
    "name": "Clash of Clans 17",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_346_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_346_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_346_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_346_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_346_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_347": {
    "name": "Apex Legends Mobile 17",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_347_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_347_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_347_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_347_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_348": {
    "name": "Minecraft 17",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_348_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_348_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_348_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_348_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_348_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_349": {
    "name": "Brawl Stars 17",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_349_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_349_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_349_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_349_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_349_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_349_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_350": {
    "name": "Clash Royale 17",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_350_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_350_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_350_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_350_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_350_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_350_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_351": {
    "name": "EA FC 24 17",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_351_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_351_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_351_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_351_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_351_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_352": {
    "name": "TikTok 17",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_352_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_352_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_352_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_352_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_352_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_352_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_353": {
    "name": "Steam Wallet 17",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_353_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_353_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_353_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_353_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_353_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_354": {
    "name": "PlayStation Store 17",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_354_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_354_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_354_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_354_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_355": {
    "name": "Xbox Gift Card 17",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_355_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_355_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_355_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_355_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_356": {
    "name": "Nintendo eShop 17",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_356_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_356_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_356_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_357": {
    "name": "PUBG Mobile 18",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_357_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_357_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_357_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_357_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_357_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_357_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_358": {
    "name": "Free Fire 18",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_358_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_358_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_358_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_358_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_358_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_358_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_359": {
    "name": "Highrise 18",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_359_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_359_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_359_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_359_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_359_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_359_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_360": {
    "name": "Roblox 18",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_360_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_360_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_360_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_360_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_360_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_361": {
    "name": "Fortnite 18",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_361_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_361_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_361_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_361_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_362": {
    "name": "Call of Duty Mobile 18",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_362_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_362_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_362_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_362_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_362_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_362_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_363": {
    "name": "Genshin Impact 18",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_363_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_363_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_363_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_363_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_363_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_363_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_364": {
    "name": "Mobile Legends 18",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_364_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_364_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_364_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_364_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_364_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_364_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_365": {
    "name": "League of Legends 18",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_365_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_365_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_365_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_365_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_365_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_366": {
    "name": "Valorant 18",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_366_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_366_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_366_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_366_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_366_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_366_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_367": {
    "name": "Clash of Clans 18",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_367_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_367_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_367_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_367_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_367_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_368": {
    "name": "Apex Legends Mobile 18",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_368_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_368_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_368_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_368_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_369": {
    "name": "Minecraft 18",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_369_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_369_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_369_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_369_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_369_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_370": {
    "name": "Brawl Stars 18",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_370_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_370_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_370_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_370_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_370_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_370_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_371": {
    "name": "Clash Royale 18",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_371_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_371_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_371_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_371_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_371_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_371_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_372": {
    "name": "EA FC 24 18",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_372_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_372_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_372_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_372_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_372_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_373": {
    "name": "TikTok 18",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_373_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_373_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_373_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_373_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_373_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_373_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_374": {
    "name": "Steam Wallet 18",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_374_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_374_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_374_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_374_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_374_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_375": {
    "name": "PlayStation Store 18",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_375_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_375_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_375_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_375_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_376": {
    "name": "Xbox Gift Card 18",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_376_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_376_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_376_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_376_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_377": {
    "name": "Nintendo eShop 18",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_377_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_377_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_377_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_378": {
    "name": "PUBG Mobile 19",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_378_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_378_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_378_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_378_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_378_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_378_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_379": {
    "name": "Free Fire 19",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_379_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_379_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_379_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_379_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_379_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_379_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_380": {
    "name": "Highrise 19",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_380_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_380_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_380_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_380_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_380_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_380_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_381": {
    "name": "Roblox 19",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_381_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_381_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_381_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_381_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_381_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_382": {
    "name": "Fortnite 19",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_382_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_382_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_382_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_382_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_383": {
    "name": "Call of Duty Mobile 19",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_383_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_383_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_383_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_383_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_383_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_383_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_384": {
    "name": "Genshin Impact 19",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_384_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_384_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_384_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_384_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_384_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_384_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_385": {
    "name": "Mobile Legends 19",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_385_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_385_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_385_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_385_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_385_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_385_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_386": {
    "name": "League of Legends 19",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_386_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_386_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_386_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_386_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_386_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_387": {
    "name": "Valorant 19",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_387_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_387_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_387_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_387_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_387_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_387_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_388": {
    "name": "Clash of Clans 19",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_388_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_388_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_388_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_388_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_388_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_389": {
    "name": "Apex Legends Mobile 19",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_389_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_389_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_389_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_389_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_390": {
    "name": "Minecraft 19",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_390_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_390_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_390_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_390_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_390_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_391": {
    "name": "Brawl Stars 19",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_391_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_391_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_391_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_391_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_391_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_391_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_392": {
    "name": "Clash Royale 19",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_392_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_392_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_392_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_392_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_392_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_392_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_393": {
    "name": "EA FC 24 19",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_393_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_393_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_393_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_393_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_393_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_394": {
    "name": "TikTok 19",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_394_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_394_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_394_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_394_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_394_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_394_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_395": {
    "name": "Steam Wallet 19",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_395_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_395_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_395_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_395_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_395_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_396": {
    "name": "PlayStation Store 19",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_396_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_396_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_396_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_396_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_397": {
    "name": "Xbox Gift Card 19",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_397_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_397_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_397_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_397_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_398": {
    "name": "Nintendo eShop 19",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_398_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_398_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_398_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_399": {
    "name": "PUBG Mobile 20",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_399_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_399_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_399_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_399_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_399_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_399_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_400": {
    "name": "Free Fire 20",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_400_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_400_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_400_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_400_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_400_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_400_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_401": {
    "name": "Highrise 20",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_401_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_401_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_401_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_401_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_401_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_401_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_402": {
    "name": "Roblox 20",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_402_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_402_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_402_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_402_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_402_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_403": {
    "name": "Fortnite 20",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_403_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_403_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_403_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_403_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_404": {
    "name": "Call of Duty Mobile 20",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_404_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_404_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_404_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_404_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_404_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_404_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_405": {
    "name": "Genshin Impact 20",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_405_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_405_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_405_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_405_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_405_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_405_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_406": {
    "name": "Mobile Legends 20",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_406_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_406_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_406_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_406_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_406_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_406_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_407": {
    "name": "League of Legends 20",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_407_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_407_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_407_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_407_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_407_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_408": {
    "name": "Valorant 20",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_408_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_408_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_408_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_408_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_408_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_408_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_409": {
    "name": "Clash of Clans 20",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_409_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_409_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_409_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_409_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_409_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_410": {
    "name": "Apex Legends Mobile 20",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_410_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_410_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_410_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_410_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_411": {
    "name": "Minecraft 20",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_411_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_411_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_411_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_411_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_411_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_412": {
    "name": "Brawl Stars 20",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_412_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_412_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_412_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_412_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_412_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_412_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_413": {
    "name": "Clash Royale 20",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_413_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_413_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_413_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_413_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_413_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_413_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_414": {
    "name": "EA FC 24 20",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_414_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_414_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_414_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_414_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_414_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_415": {
    "name": "TikTok 20",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_415_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_415_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_415_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_415_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_415_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_415_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_416": {
    "name": "Steam Wallet 20",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_416_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_416_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_416_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_416_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_416_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_417": {
    "name": "PlayStation Store 20",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_417_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_417_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_417_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_417_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_418": {
    "name": "Xbox Gift Card 20",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_418_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_418_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_418_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_418_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_419": {
    "name": "Nintendo eShop 20",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_419_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_419_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_419_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_420": {
    "name": "PUBG Mobile 21",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_420_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_420_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_420_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_420_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_420_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_420_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_421": {
    "name": "Free Fire 21",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_421_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_421_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_421_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_421_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_421_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_421_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_422": {
    "name": "Highrise 21",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_422_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_422_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_422_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_422_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_422_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_422_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_423": {
    "name": "Roblox 21",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_423_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_423_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_423_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_423_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_423_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_424": {
    "name": "Fortnite 21",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_424_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_424_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_424_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_424_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_425": {
    "name": "Call of Duty Mobile 21",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_425_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_425_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_425_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_425_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_425_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_425_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_426": {
    "name": "Genshin Impact 21",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_426_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_426_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_426_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_426_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_426_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_426_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_427": {
    "name": "Mobile Legends 21",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_427_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_427_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_427_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_427_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_427_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_427_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_428": {
    "name": "League of Legends 21",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_428_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_428_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_428_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_428_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_428_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_429": {
    "name": "Valorant 21",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_429_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_429_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_429_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_429_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_429_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_429_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_430": {
    "name": "Clash of Clans 21",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_430_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_430_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_430_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_430_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_430_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_431": {
    "name": "Apex Legends Mobile 21",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_431_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_431_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_431_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_431_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_432": {
    "name": "Minecraft 21",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_432_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_432_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_432_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_432_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_432_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_433": {
    "name": "Brawl Stars 21",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_433_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_433_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_433_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_433_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_433_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_433_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_434": {
    "name": "Clash Royale 21",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_434_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_434_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_434_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_434_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_434_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_434_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_435": {
    "name": "EA FC 24 21",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_435_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_435_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_435_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_435_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_435_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_436": {
    "name": "TikTok 21",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_436_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_436_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_436_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_436_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_436_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_436_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_437": {
    "name": "Steam Wallet 21",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_437_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_437_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_437_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_437_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_437_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_438": {
    "name": "PlayStation Store 21",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_438_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_438_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_438_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_438_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_439": {
    "name": "Xbox Gift Card 21",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_439_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_439_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_439_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_439_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_440": {
    "name": "Nintendo eShop 21",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_440_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_440_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_440_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_441": {
    "name": "PUBG Mobile 22",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_441_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_441_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_441_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_441_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_441_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_441_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_442": {
    "name": "Free Fire 22",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_442_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_442_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_442_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_442_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_442_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_442_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_443": {
    "name": "Highrise 22",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_443_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_443_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_443_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_443_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_443_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_443_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_444": {
    "name": "Roblox 22",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_444_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_444_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_444_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_444_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_444_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_445": {
    "name": "Fortnite 22",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_445_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_445_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_445_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_445_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_446": {
    "name": "Call of Duty Mobile 22",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_446_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_446_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_446_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_446_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_446_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_446_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_447": {
    "name": "Genshin Impact 22",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_447_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_447_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_447_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_447_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_447_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_447_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_448": {
    "name": "Mobile Legends 22",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_448_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_448_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_448_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_448_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_448_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_448_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_449": {
    "name": "League of Legends 22",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_449_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_449_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_449_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_449_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_449_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_450": {
    "name": "Valorant 22",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_450_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_450_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_450_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_450_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_450_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_450_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_451": {
    "name": "Clash of Clans 22",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_451_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_451_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_451_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_451_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_451_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_452": {
    "name": "Apex Legends Mobile 22",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_452_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_452_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_452_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_452_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_453": {
    "name": "Minecraft 22",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_453_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_453_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_453_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_453_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_453_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_454": {
    "name": "Brawl Stars 22",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_454_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_454_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_454_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_454_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_454_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_454_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_455": {
    "name": "Clash Royale 22",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_455_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_455_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_455_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_455_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_455_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_455_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_456": {
    "name": "EA FC 24 22",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_456_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_456_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_456_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_456_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_456_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_457": {
    "name": "TikTok 22",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_457_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_457_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_457_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_457_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_457_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_457_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_458": {
    "name": "Steam Wallet 22",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_458_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_458_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_458_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_458_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_458_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_459": {
    "name": "PlayStation Store 22",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_459_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_459_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_459_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_459_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_460": {
    "name": "Xbox Gift Card 22",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_460_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_460_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_460_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_460_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_461": {
    "name": "Nintendo eShop 22",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_461_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_461_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_461_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_462": {
    "name": "PUBG Mobile 23",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_462_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_462_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_462_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_462_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_462_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_462_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_463": {
    "name": "Free Fire 23",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_463_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_463_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_463_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_463_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_463_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_463_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_464": {
    "name": "Highrise 23",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_464_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_464_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_464_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_464_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_464_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_464_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_465": {
    "name": "Roblox 23",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_465_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_465_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_465_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_465_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_465_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_466": {
    "name": "Fortnite 23",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_466_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_466_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_466_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_466_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_467": {
    "name": "Call of Duty Mobile 23",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_467_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_467_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_467_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_467_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_467_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_467_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_468": {
    "name": "Genshin Impact 23",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_468_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_468_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_468_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_468_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_468_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_468_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_469": {
    "name": "Mobile Legends 23",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_469_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_469_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_469_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_469_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_469_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_469_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_470": {
    "name": "League of Legends 23",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_470_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_470_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_470_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_470_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_470_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_471": {
    "name": "Valorant 23",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_471_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_471_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_471_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_471_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_471_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_471_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_472": {
    "name": "Clash of Clans 23",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_472_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_472_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_472_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_472_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_472_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_473": {
    "name": "Apex Legends Mobile 23",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_473_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_473_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_473_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_473_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_474": {
    "name": "Minecraft 23",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_474_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_474_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_474_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_474_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_474_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_475": {
    "name": "Brawl Stars 23",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_475_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_475_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_475_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_475_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_475_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_475_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_476": {
    "name": "Clash Royale 23",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_476_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_476_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_476_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_476_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_476_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_476_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_477": {
    "name": "EA FC 24 23",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_477_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_477_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_477_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_477_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_477_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_478": {
    "name": "TikTok 23",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_478_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_478_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_478_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_478_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_478_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_478_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_479": {
    "name": "Steam Wallet 23",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_479_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_479_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_479_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_479_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_479_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_480": {
    "name": "PlayStation Store 23",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_480_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_480_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_480_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_480_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_481": {
    "name": "Xbox Gift Card 23",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_481_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_481_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_481_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_481_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_482": {
    "name": "Nintendo eShop 23",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_482_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_482_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_482_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_483": {
    "name": "PUBG Mobile 24",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_483_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_483_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_483_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_483_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_483_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_483_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_484": {
    "name": "Free Fire 24",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_484_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_484_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_484_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_484_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_484_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_484_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_485": {
    "name": "Highrise 24",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_485_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_485_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_485_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_485_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_485_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_485_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_486": {
    "name": "Roblox 24",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_486_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_486_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_486_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_486_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_486_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_487": {
    "name": "Fortnite 24",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_487_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_487_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_487_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_487_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_488": {
    "name": "Call of Duty Mobile 24",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_488_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_488_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_488_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_488_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_488_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_488_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_489": {
    "name": "Genshin Impact 24",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_489_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_489_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_489_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_489_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_489_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_489_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_490": {
    "name": "Mobile Legends 24",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_490_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_490_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_490_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_490_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_490_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_490_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_491": {
    "name": "League of Legends 24",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_491_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_491_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_491_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_491_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_491_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_492": {
    "name": "Valorant 24",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_492_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_492_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_492_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_492_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_492_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_492_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_493": {
    "name": "Clash of Clans 24",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_493_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_493_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_493_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_493_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_493_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_494": {
    "name": "Apex Legends Mobile 24",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_494_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_494_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_494_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_494_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_495": {
    "name": "Minecraft 24",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_495_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_495_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_495_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_495_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_495_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_496": {
    "name": "Brawl Stars 24",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_496_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_496_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_496_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_496_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_496_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_496_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_497": {
    "name": "Clash Royale 24",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_497_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_497_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_497_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_497_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_497_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_497_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_498": {
    "name": "EA FC 24 24",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_498_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_498_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_498_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_498_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_498_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_499": {
    "name": "TikTok 24",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_499_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_499_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_499_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_499_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_499_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_499_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_500": {
    "name": "Steam Wallet 24",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_500_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_500_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_500_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_500_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_500_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_501": {
    "name": "PlayStation Store 24",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_501_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_501_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_501_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_501_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_502": {
    "name": "Xbox Gift Card 24",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_502_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_502_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_502_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_502_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_503": {
    "name": "Nintendo eShop 24",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_503_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_503_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_503_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_504": {
    "name": "PUBG Mobile 25",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_504_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_504_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_504_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_504_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_504_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_504_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_505": {
    "name": "Free Fire 25",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_505_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_505_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_505_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_505_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_505_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_505_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_506": {
    "name": "Highrise 25",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_506_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_506_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_506_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_506_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_506_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_506_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_507": {
    "name": "Roblox 25",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_507_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_507_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_507_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_507_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_507_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_508": {
    "name": "Fortnite 25",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_508_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_508_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_508_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_508_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_509": {
    "name": "Call of Duty Mobile 25",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_509_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_509_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_509_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_509_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_509_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_509_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_510": {
    "name": "Genshin Impact 25",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_510_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_510_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_510_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_510_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_510_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_510_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_511": {
    "name": "Mobile Legends 25",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_511_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_511_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_511_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_511_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_511_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_511_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_512": {
    "name": "League of Legends 25",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_512_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_512_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_512_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_512_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_512_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_513": {
    "name": "Valorant 25",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_513_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_513_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_513_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_513_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_513_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_513_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_514": {
    "name": "Clash of Clans 25",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_514_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_514_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_514_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_514_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_514_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_515": {
    "name": "Apex Legends Mobile 25",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_515_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_515_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_515_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_515_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_516": {
    "name": "Minecraft 25",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_516_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_516_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_516_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_516_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_516_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_517": {
    "name": "Brawl Stars 25",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_517_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_517_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_517_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_517_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_517_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_517_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_518": {
    "name": "Clash Royale 25",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_518_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_518_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_518_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_518_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_518_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_518_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_519": {
    "name": "EA FC 24 25",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_519_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_519_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_519_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_519_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_519_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_520": {
    "name": "TikTok 25",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_520_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_520_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_520_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_520_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_520_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_520_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_521": {
    "name": "Steam Wallet 25",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_521_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_521_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_521_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_521_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_521_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_522": {
    "name": "PlayStation Store 25",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_522_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_522_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_522_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_522_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_523": {
    "name": "Xbox Gift Card 25",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_523_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_523_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_523_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_523_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_524": {
    "name": "Nintendo eShop 25",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_524_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_524_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_524_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_525": {
    "name": "PUBG Mobile 26",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_525_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_525_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_525_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_525_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_525_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_525_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_526": {
    "name": "Free Fire 26",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_526_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_526_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_526_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_526_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_526_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_526_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_527": {
    "name": "Highrise 26",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_527_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_527_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_527_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_527_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_527_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_527_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_528": {
    "name": "Roblox 26",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_528_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_528_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_528_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_528_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_528_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_529": {
    "name": "Fortnite 26",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_529_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_529_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_529_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_529_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_530": {
    "name": "Call of Duty Mobile 26",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_530_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_530_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_530_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_530_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_530_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_530_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_531": {
    "name": "Genshin Impact 26",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_531_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_531_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_531_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_531_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_531_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_531_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_532": {
    "name": "Mobile Legends 26",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_532_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_532_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_532_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_532_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_532_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_532_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_533": {
    "name": "League of Legends 26",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_533_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_533_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_533_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_533_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_533_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_534": {
    "name": "Valorant 26",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_534_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_534_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_534_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_534_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_534_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_534_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_535": {
    "name": "Clash of Clans 26",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_535_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_535_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_535_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_535_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_535_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_536": {
    "name": "Apex Legends Mobile 26",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_536_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_536_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_536_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_536_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_537": {
    "name": "Minecraft 26",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_537_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_537_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_537_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_537_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_537_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_538": {
    "name": "Brawl Stars 26",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_538_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_538_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_538_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_538_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_538_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_538_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_539": {
    "name": "Clash Royale 26",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_539_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_539_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_539_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_539_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_539_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_539_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_540": {
    "name": "EA FC 24 26",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_540_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_540_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_540_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_540_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_540_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_541": {
    "name": "TikTok 26",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_541_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_541_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_541_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_541_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_541_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_541_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_542": {
    "name": "Steam Wallet 26",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_542_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_542_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_542_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_542_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_542_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_543": {
    "name": "PlayStation Store 26",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_543_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_543_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_543_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_543_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_544": {
    "name": "Xbox Gift Card 26",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_544_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_544_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_544_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_544_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_545": {
    "name": "Nintendo eShop 26",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_545_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_545_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_545_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_546": {
    "name": "PUBG Mobile 27",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_546_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_546_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_546_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_546_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_546_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_546_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_547": {
    "name": "Free Fire 27",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_547_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_547_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_547_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_547_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_547_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_547_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_548": {
    "name": "Highrise 27",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_548_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_548_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_548_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_548_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_548_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_548_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_549": {
    "name": "Roblox 27",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_549_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_549_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_549_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_549_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_549_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_550": {
    "name": "Fortnite 27",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_550_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_550_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_550_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_550_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_551": {
    "name": "Call of Duty Mobile 27",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_551_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_551_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_551_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_551_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_551_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_551_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_552": {
    "name": "Genshin Impact 27",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_552_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_552_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_552_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_552_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_552_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_552_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_553": {
    "name": "Mobile Legends 27",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_553_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_553_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_553_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_553_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_553_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_553_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_554": {
    "name": "League of Legends 27",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_554_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_554_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_554_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_554_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_554_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_555": {
    "name": "Valorant 27",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_555_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_555_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_555_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_555_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_555_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_555_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_556": {
    "name": "Clash of Clans 27",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_556_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_556_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_556_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_556_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_556_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_557": {
    "name": "Apex Legends Mobile 27",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_557_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_557_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_557_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_557_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_558": {
    "name": "Minecraft 27",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_558_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_558_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_558_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_558_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_558_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_559": {
    "name": "Brawl Stars 27",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_559_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_559_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_559_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_559_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_559_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_559_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_560": {
    "name": "Clash Royale 27",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_560_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_560_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_560_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_560_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_560_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_560_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_561": {
    "name": "EA FC 24 27",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_561_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_561_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_561_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_561_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_561_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_562": {
    "name": "TikTok 27",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_562_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_562_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_562_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_562_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_562_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_562_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_563": {
    "name": "Steam Wallet 27",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_563_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_563_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_563_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_563_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_563_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_564": {
    "name": "PlayStation Store 27",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_564_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_564_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_564_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_564_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_565": {
    "name": "Xbox Gift Card 27",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_565_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_565_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_565_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_565_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_566": {
    "name": "Nintendo eShop 27",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_566_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_566_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_566_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_567": {
    "name": "PUBG Mobile 28",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_567_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_567_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_567_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_567_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_567_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_567_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_568": {
    "name": "Free Fire 28",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_568_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_568_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_568_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_568_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_568_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_568_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_569": {
    "name": "Highrise 28",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_569_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_569_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_569_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_569_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_569_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_569_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_570": {
    "name": "Roblox 28",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_570_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_570_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_570_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_570_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_570_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_571": {
    "name": "Fortnite 28",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_571_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_571_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_571_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_571_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_572": {
    "name": "Call of Duty Mobile 28",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_572_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_572_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_572_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_572_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_572_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_572_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_573": {
    "name": "Genshin Impact 28",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_573_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_573_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_573_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_573_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_573_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_573_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_574": {
    "name": "Mobile Legends 28",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_574_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_574_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_574_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_574_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_574_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_574_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_575": {
    "name": "League of Legends 28",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_575_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_575_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_575_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_575_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_575_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_576": {
    "name": "Valorant 28",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_576_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_576_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_576_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_576_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_576_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_576_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_577": {
    "name": "Clash of Clans 28",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_577_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_577_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_577_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_577_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_577_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_578": {
    "name": "Apex Legends Mobile 28",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_578_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_578_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_578_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_578_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_579": {
    "name": "Minecraft 28",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_579_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_579_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_579_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_579_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_579_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_580": {
    "name": "Brawl Stars 28",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_580_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_580_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_580_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_580_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_580_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_580_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_581": {
    "name": "Clash Royale 28",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_581_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_581_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_581_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_581_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_581_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_581_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_582": {
    "name": "EA FC 24 28",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_582_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_582_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_582_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_582_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_582_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_583": {
    "name": "TikTok 28",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_583_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_583_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_583_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_583_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_583_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_583_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_584": {
    "name": "Steam Wallet 28",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_584_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_584_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_584_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_584_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_584_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_585": {
    "name": "PlayStation Store 28",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_585_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_585_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_585_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_585_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_586": {
    "name": "Xbox Gift Card 28",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_586_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_586_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_586_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_586_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_587": {
    "name": "Nintendo eShop 28",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_587_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_587_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_587_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_588": {
    "name": "PUBG Mobile 29",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_588_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_588_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_588_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_588_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_588_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_588_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_589": {
    "name": "Free Fire 29",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_589_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_589_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_589_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_589_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_589_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_589_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_590": {
    "name": "Highrise 29",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_590_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_590_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_590_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_590_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_590_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_590_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_591": {
    "name": "Roblox 29",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_591_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_591_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_591_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_591_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_591_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_592": {
    "name": "Fortnite 29",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_592_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_592_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_592_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_592_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_593": {
    "name": "Call of Duty Mobile 29",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_593_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_593_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_593_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_593_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_593_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_593_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_594": {
    "name": "Genshin Impact 29",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_594_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_594_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_594_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_594_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_594_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_594_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_595": {
    "name": "Mobile Legends 29",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_595_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_595_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_595_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_595_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_595_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_595_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_596": {
    "name": "League of Legends 29",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_596_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_596_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_596_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_596_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_596_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_597": {
    "name": "Valorant 29",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_597_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_597_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_597_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_597_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_597_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_597_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_598": {
    "name": "Clash of Clans 29",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_598_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_598_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_598_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_598_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_598_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_599": {
    "name": "Apex Legends Mobile 29",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_599_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_599_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_599_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_599_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_600": {
    "name": "Minecraft 29",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_600_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_600_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_600_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_600_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_600_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_601": {
    "name": "Brawl Stars 29",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_601_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_601_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_601_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_601_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_601_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_601_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_602": {
    "name": "Clash Royale 29",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_602_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_602_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_602_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_602_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_602_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_602_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_603": {
    "name": "EA FC 24 29",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_603_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_603_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_603_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_603_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_603_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_604": {
    "name": "TikTok 29",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_604_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_604_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_604_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_604_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_604_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_604_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_605": {
    "name": "Steam Wallet 29",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_605_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_605_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_605_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_605_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_605_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_606": {
    "name": "PlayStation Store 29",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_606_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_606_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_606_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_606_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_607": {
    "name": "Xbox Gift Card 29",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_607_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_607_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_607_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_607_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_608": {
    "name": "Nintendo eShop 29",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_608_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_608_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_608_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_609": {
    "name": "PUBG Mobile 30",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_609_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_609_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_609_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_609_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_609_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_609_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_610": {
    "name": "Free Fire 30",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_610_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_610_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_610_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_610_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_610_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_610_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_611": {
    "name": "Highrise 30",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_611_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_611_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_611_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_611_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_611_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_611_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_612": {
    "name": "Roblox 30",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_612_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_612_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_612_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_612_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_612_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_613": {
    "name": "Fortnite 30",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_613_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_613_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_613_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_613_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_614": {
    "name": "Call of Duty Mobile 30",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_614_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_614_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_614_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_614_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_614_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_614_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_615": {
    "name": "Genshin Impact 30",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_615_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_615_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_615_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_615_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_615_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_615_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_616": {
    "name": "Mobile Legends 30",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_616_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_616_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_616_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_616_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_616_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_616_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_617": {
    "name": "League of Legends 30",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_617_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_617_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_617_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_617_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_617_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_618": {
    "name": "Valorant 30",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_618_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_618_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_618_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_618_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_618_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_618_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_619": {
    "name": "Clash of Clans 30",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_619_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_619_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_619_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_619_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_619_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_620": {
    "name": "Apex Legends Mobile 30",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_620_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_620_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_620_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_620_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_621": {
    "name": "Minecraft 30",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_621_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_621_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_621_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_621_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_621_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_622": {
    "name": "Brawl Stars 30",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_622_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_622_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_622_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_622_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_622_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_622_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_623": {
    "name": "Clash Royale 30",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_623_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_623_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_623_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_623_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_623_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_623_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_624": {
    "name": "EA FC 24 30",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_624_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_624_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_624_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_624_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_624_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_625": {
    "name": "TikTok 30",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_625_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_625_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_625_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_625_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_625_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_625_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_626": {
    "name": "Steam Wallet 30",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_626_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_626_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_626_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_626_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_626_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_627": {
    "name": "PlayStation Store 30",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_627_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_627_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_627_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_627_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_628": {
    "name": "Xbox Gift Card 30",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_628_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_628_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_628_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_628_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_629": {
    "name": "Nintendo eShop 30",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_629_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_629_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_629_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_630": {
    "name": "PUBG Mobile 31",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_630_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_630_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_630_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_630_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_630_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_630_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_631": {
    "name": "Free Fire 31",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_631_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_631_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_631_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_631_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_631_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_631_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_632": {
    "name": "Highrise 31",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_632_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_632_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_632_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_632_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_632_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_632_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_633": {
    "name": "Roblox 31",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_633_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_633_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_633_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_633_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_633_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_634": {
    "name": "Fortnite 31",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_634_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_634_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_634_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_634_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_635": {
    "name": "Call of Duty Mobile 31",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_635_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_635_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_635_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_635_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_635_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_635_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_636": {
    "name": "Genshin Impact 31",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_636_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_636_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_636_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_636_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_636_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_636_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_637": {
    "name": "Mobile Legends 31",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_637_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_637_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_637_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_637_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_637_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_637_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_638": {
    "name": "League of Legends 31",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_638_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_638_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_638_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_638_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_638_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_639": {
    "name": "Valorant 31",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_639_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_639_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_639_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_639_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_639_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_639_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_640": {
    "name": "Clash of Clans 31",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_640_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_640_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_640_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_640_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_640_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_641": {
    "name": "Apex Legends Mobile 31",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_641_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_641_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_641_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_641_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_642": {
    "name": "Minecraft 31",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_642_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_642_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_642_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_642_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_642_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_643": {
    "name": "Brawl Stars 31",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_643_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_643_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_643_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_643_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_643_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_643_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_644": {
    "name": "Clash Royale 31",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_644_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_644_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_644_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_644_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_644_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_644_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_645": {
    "name": "EA FC 24 31",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_645_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_645_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_645_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_645_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_645_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_646": {
    "name": "TikTok 31",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_646_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_646_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_646_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_646_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_646_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_646_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_647": {
    "name": "Steam Wallet 31",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_647_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_647_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_647_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_647_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_647_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_648": {
    "name": "PlayStation Store 31",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_648_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_648_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_648_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_648_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_649": {
    "name": "Xbox Gift Card 31",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_649_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_649_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_649_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_649_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_650": {
    "name": "Nintendo eShop 31",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_650_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_650_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_650_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_651": {
    "name": "PUBG Mobile 32",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_651_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_651_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_651_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_651_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_651_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_651_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_652": {
    "name": "Free Fire 32",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_652_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_652_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_652_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_652_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_652_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_652_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_653": {
    "name": "Highrise 32",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_653_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_653_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_653_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_653_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_653_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_653_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_654": {
    "name": "Roblox 32",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_654_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_654_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_654_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_654_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_654_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_655": {
    "name": "Fortnite 32",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_655_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_655_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_655_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_655_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_656": {
    "name": "Call of Duty Mobile 32",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_656_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_656_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_656_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_656_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_656_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_656_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_657": {
    "name": "Genshin Impact 32",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_657_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_657_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_657_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_657_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_657_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_657_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_658": {
    "name": "Mobile Legends 32",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_658_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_658_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_658_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_658_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_658_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_658_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_659": {
    "name": "League of Legends 32",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_659_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_659_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_659_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_659_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_659_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_660": {
    "name": "Valorant 32",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_660_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_660_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_660_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_660_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_660_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_660_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_661": {
    "name": "Clash of Clans 32",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_661_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_661_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_661_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_661_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_661_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_662": {
    "name": "Apex Legends Mobile 32",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_662_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_662_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_662_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_662_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_663": {
    "name": "Minecraft 32",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_663_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_663_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_663_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_663_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_663_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_664": {
    "name": "Brawl Stars 32",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_664_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_664_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_664_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_664_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_664_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_664_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_665": {
    "name": "Clash Royale 32",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_665_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_665_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_665_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_665_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_665_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_665_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_666": {
    "name": "EA FC 24 32",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_666_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_666_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_666_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_666_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_666_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_667": {
    "name": "TikTok 32",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_667_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_667_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_667_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_667_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_667_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_667_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_668": {
    "name": "Steam Wallet 32",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_668_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_668_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_668_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_668_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_668_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_669": {
    "name": "PlayStation Store 32",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_669_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_669_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_669_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_669_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_670": {
    "name": "Xbox Gift Card 32",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_670_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_670_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_670_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_670_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_671": {
    "name": "Nintendo eShop 32",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_671_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_671_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_671_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_672": {
    "name": "PUBG Mobile 33",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_672_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_672_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_672_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_672_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_672_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_672_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_673": {
    "name": "Free Fire 33",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_673_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_673_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_673_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_673_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_673_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_673_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_674": {
    "name": "Highrise 33",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_674_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_674_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_674_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_674_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_674_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_674_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_675": {
    "name": "Roblox 33",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_675_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_675_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_675_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_675_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_675_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_676": {
    "name": "Fortnite 33",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_676_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_676_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_676_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_676_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_677": {
    "name": "Call of Duty Mobile 33",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_677_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_677_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_677_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_677_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_677_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_677_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_678": {
    "name": "Genshin Impact 33",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_678_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_678_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_678_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_678_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_678_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_678_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_679": {
    "name": "Mobile Legends 33",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_679_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_679_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_679_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_679_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_679_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_679_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_680": {
    "name": "League of Legends 33",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_680_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_680_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_680_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_680_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_680_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_681": {
    "name": "Valorant 33",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_681_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_681_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_681_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_681_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_681_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_681_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_682": {
    "name": "Clash of Clans 33",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_682_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_682_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_682_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_682_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_682_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_683": {
    "name": "Apex Legends Mobile 33",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_683_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_683_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_683_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_683_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_684": {
    "name": "Minecraft 33",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_684_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_684_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_684_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_684_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_684_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_685": {
    "name": "Brawl Stars 33",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_685_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_685_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_685_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_685_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_685_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_685_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_686": {
    "name": "Clash Royale 33",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_686_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_686_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_686_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_686_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_686_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_686_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_687": {
    "name": "EA FC 24 33",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_687_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_687_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_687_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_687_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_687_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_688": {
    "name": "TikTok 33",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_688_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_688_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_688_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_688_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_688_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_688_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_689": {
    "name": "Steam Wallet 33",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_689_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_689_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_689_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_689_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_689_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_690": {
    "name": "PlayStation Store 33",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_690_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_690_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_690_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_690_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_691": {
    "name": "Xbox Gift Card 33",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_691_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_691_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_691_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_691_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_692": {
    "name": "Nintendo eShop 33",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_692_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_692_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_692_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_693": {
    "name": "PUBG Mobile 34",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_693_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_693_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_693_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_693_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_693_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_693_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_694": {
    "name": "Free Fire 34",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_694_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_694_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_694_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_694_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_694_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_694_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_695": {
    "name": "Highrise 34",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_695_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_695_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_695_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_695_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_695_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_695_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_696": {
    "name": "Roblox 34",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_696_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_696_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_696_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_696_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_696_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_697": {
    "name": "Fortnite 34",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_697_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_697_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_697_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_697_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_698": {
    "name": "Call of Duty Mobile 34",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_698_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_698_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_698_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_698_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_698_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_698_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_699": {
    "name": "Genshin Impact 34",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_699_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_699_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_699_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_699_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_699_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_699_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_700": {
    "name": "Mobile Legends 34",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_700_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_700_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_700_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_700_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_700_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_700_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_701": {
    "name": "League of Legends 34",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_701_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_701_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_701_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_701_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_701_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_702": {
    "name": "Valorant 34",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_702_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_702_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_702_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_702_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_702_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_702_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_703": {
    "name": "Clash of Clans 34",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_703_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_703_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_703_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_703_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_703_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_704": {
    "name": "Apex Legends Mobile 34",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_704_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_704_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_704_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_704_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_705": {
    "name": "Minecraft 34",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_705_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_705_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_705_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_705_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_705_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_706": {
    "name": "Brawl Stars 34",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_706_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_706_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_706_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_706_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_706_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_706_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_707": {
    "name": "Clash Royale 34",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_707_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_707_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_707_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_707_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_707_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_707_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_708": {
    "name": "EA FC 24 34",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_708_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_708_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_708_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_708_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_708_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_709": {
    "name": "TikTok 34",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_709_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_709_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_709_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_709_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_709_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_709_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_710": {
    "name": "Steam Wallet 34",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_710_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_710_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_710_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_710_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_710_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_711": {
    "name": "PlayStation Store 34",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_711_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_711_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_711_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_711_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_712": {
    "name": "Xbox Gift Card 34",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_712_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_712_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_712_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_712_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_713": {
    "name": "Nintendo eShop 34",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_713_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_713_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_713_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_714": {
    "name": "PUBG Mobile 35",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_714_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_714_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_714_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_714_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_714_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_714_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_715": {
    "name": "Free Fire 35",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_715_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_715_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_715_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_715_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_715_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_715_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_716": {
    "name": "Highrise 35",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_716_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_716_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_716_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_716_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_716_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_716_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_717": {
    "name": "Roblox 35",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_717_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_717_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_717_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_717_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_717_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_718": {
    "name": "Fortnite 35",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_718_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_718_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_718_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_718_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_719": {
    "name": "Call of Duty Mobile 35",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_719_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_719_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_719_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_719_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_719_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_719_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_720": {
    "name": "Genshin Impact 35",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_720_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_720_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_720_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_720_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_720_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_720_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_721": {
    "name": "Mobile Legends 35",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_721_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_721_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_721_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_721_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_721_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_721_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_722": {
    "name": "League of Legends 35",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_722_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_722_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_722_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_722_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_722_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_723": {
    "name": "Valorant 35",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_723_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_723_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_723_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_723_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_723_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_723_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_724": {
    "name": "Clash of Clans 35",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_724_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_724_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_724_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_724_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_724_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_725": {
    "name": "Apex Legends Mobile 35",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_725_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_725_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_725_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_725_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_726": {
    "name": "Minecraft 35",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_726_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_726_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_726_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_726_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_726_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_727": {
    "name": "Brawl Stars 35",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_727_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_727_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_727_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_727_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_727_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_727_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_728": {
    "name": "Clash Royale 35",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_728_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_728_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_728_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_728_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_728_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_728_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_729": {
    "name": "EA FC 24 35",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_729_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_729_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_729_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_729_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_729_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_730": {
    "name": "TikTok 35",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_730_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_730_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_730_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_730_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_730_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_730_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_731": {
    "name": "Steam Wallet 35",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_731_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_731_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_731_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_731_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_731_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_732": {
    "name": "PlayStation Store 35",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_732_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_732_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_732_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_732_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_733": {
    "name": "Xbox Gift Card 35",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_733_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_733_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_733_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_733_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_734": {
    "name": "Nintendo eShop 35",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_734_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_734_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_734_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_735": {
    "name": "PUBG Mobile 36",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_735_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_735_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_735_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_735_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_735_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_735_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_736": {
    "name": "Free Fire 36",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_736_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_736_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_736_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_736_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_736_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_736_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_737": {
    "name": "Highrise 36",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_737_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_737_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_737_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_737_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_737_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_737_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_738": {
    "name": "Roblox 36",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_738_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_738_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_738_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_738_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_738_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_739": {
    "name": "Fortnite 36",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_739_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_739_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_739_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_739_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_740": {
    "name": "Call of Duty Mobile 36",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_740_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_740_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_740_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_740_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_740_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_740_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_741": {
    "name": "Genshin Impact 36",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_741_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_741_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_741_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_741_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_741_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_741_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_742": {
    "name": "Mobile Legends 36",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_742_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_742_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_742_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_742_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_742_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_742_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_743": {
    "name": "League of Legends 36",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_743_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_743_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_743_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_743_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_743_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_744": {
    "name": "Valorant 36",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_744_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_744_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_744_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_744_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_744_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_744_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_745": {
    "name": "Clash of Clans 36",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_745_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_745_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_745_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_745_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_745_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_746": {
    "name": "Apex Legends Mobile 36",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_746_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_746_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_746_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_746_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_747": {
    "name": "Minecraft 36",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_747_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_747_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_747_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_747_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_747_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_748": {
    "name": "Brawl Stars 36",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_748_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_748_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_748_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_748_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_748_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_748_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_749": {
    "name": "Clash Royale 36",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_749_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_749_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_749_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_749_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_749_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_749_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_750": {
    "name": "EA FC 24 36",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_750_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_750_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_750_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_750_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_750_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_751": {
    "name": "TikTok 36",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_751_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_751_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_751_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_751_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_751_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_751_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_752": {
    "name": "Steam Wallet 36",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_752_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_752_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_752_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_752_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_752_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_753": {
    "name": "PlayStation Store 36",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_753_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_753_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_753_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_753_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_754": {
    "name": "Xbox Gift Card 36",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_754_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_754_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_754_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_754_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_755": {
    "name": "Nintendo eShop 36",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_755_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_755_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_755_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_756": {
    "name": "PUBG Mobile 37",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_756_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_756_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_756_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_756_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_756_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_756_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_757": {
    "name": "Free Fire 37",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_757_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_757_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_757_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_757_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_757_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_757_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_758": {
    "name": "Highrise 37",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_758_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_758_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_758_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_758_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_758_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_758_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_759": {
    "name": "Roblox 37",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_759_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_759_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_759_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_759_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_759_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_760": {
    "name": "Fortnite 37",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_760_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_760_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_760_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_760_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_761": {
    "name": "Call of Duty Mobile 37",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_761_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_761_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_761_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_761_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_761_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_761_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_762": {
    "name": "Genshin Impact 37",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_762_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_762_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_762_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_762_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_762_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_762_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_763": {
    "name": "Mobile Legends 37",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_763_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_763_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_763_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_763_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_763_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_763_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_764": {
    "name": "League of Legends 37",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_764_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_764_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_764_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_764_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_764_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_765": {
    "name": "Valorant 37",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_765_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_765_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_765_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_765_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_765_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_765_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_766": {
    "name": "Clash of Clans 37",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_766_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_766_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_766_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_766_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_766_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_767": {
    "name": "Apex Legends Mobile 37",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_767_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_767_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_767_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_767_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_768": {
    "name": "Minecraft 37",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_768_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_768_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_768_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_768_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_768_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_769": {
    "name": "Brawl Stars 37",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_769_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_769_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_769_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_769_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_769_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_769_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_770": {
    "name": "Clash Royale 37",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_770_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_770_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_770_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_770_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_770_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_770_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_771": {
    "name": "EA FC 24 37",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_771_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_771_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_771_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_771_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_771_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_772": {
    "name": "TikTok 37",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_772_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_772_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_772_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_772_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_772_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_772_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_773": {
    "name": "Steam Wallet 37",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_773_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_773_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_773_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_773_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_773_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_774": {
    "name": "PlayStation Store 37",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_774_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_774_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_774_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_774_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_775": {
    "name": "Xbox Gift Card 37",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_775_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_775_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_775_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_775_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_776": {
    "name": "Nintendo eShop 37",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_776_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_776_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_776_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_777": {
    "name": "PUBG Mobile 38",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_777_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_777_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_777_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_777_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_777_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_777_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_778": {
    "name": "Free Fire 38",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_778_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_778_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_778_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_778_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_778_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_778_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_779": {
    "name": "Highrise 38",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_779_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_779_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_779_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_779_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_779_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_779_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_780": {
    "name": "Roblox 38",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_780_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_780_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_780_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_780_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_780_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_781": {
    "name": "Fortnite 38",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_781_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_781_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_781_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_781_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_782": {
    "name": "Call of Duty Mobile 38",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_782_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_782_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_782_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_782_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_782_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_782_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_783": {
    "name": "Genshin Impact 38",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_783_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_783_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_783_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_783_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_783_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_783_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_784": {
    "name": "Mobile Legends 38",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_784_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_784_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_784_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_784_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_784_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_784_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_785": {
    "name": "League of Legends 38",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_785_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_785_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_785_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_785_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_785_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_786": {
    "name": "Valorant 38",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_786_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_786_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_786_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_786_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_786_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_786_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_787": {
    "name": "Clash of Clans 38",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_787_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_787_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_787_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_787_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_787_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_788": {
    "name": "Apex Legends Mobile 38",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_788_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_788_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_788_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_788_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_789": {
    "name": "Minecraft 38",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_789_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_789_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_789_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_789_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_789_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_790": {
    "name": "Brawl Stars 38",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_790_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_790_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_790_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_790_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_790_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_790_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_791": {
    "name": "Clash Royale 38",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_791_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_791_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_791_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_791_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_791_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_791_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_792": {
    "name": "EA FC 24 38",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_792_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_792_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_792_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_792_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_792_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_793": {
    "name": "TikTok 38",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_793_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_793_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_793_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_793_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_793_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_793_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_794": {
    "name": "Steam Wallet 38",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_794_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_794_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_794_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_794_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_794_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_795": {
    "name": "PlayStation Store 38",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_795_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_795_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_795_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_795_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_796": {
    "name": "Xbox Gift Card 38",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_796_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_796_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_796_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_796_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_797": {
    "name": "Nintendo eShop 38",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_797_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_797_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_797_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_798": {
    "name": "PUBG Mobile 39",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_798_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_798_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_798_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_798_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_798_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_798_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_799": {
    "name": "Free Fire 39",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_799_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_799_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_799_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_799_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_799_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_799_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_800": {
    "name": "Highrise 39",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_800_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_800_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_800_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_800_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_800_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_800_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_801": {
    "name": "Roblox 39",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_801_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_801_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_801_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_801_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_801_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_802": {
    "name": "Fortnite 39",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_802_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_802_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_802_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_802_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_803": {
    "name": "Call of Duty Mobile 39",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_803_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_803_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_803_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_803_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_803_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_803_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_804": {
    "name": "Genshin Impact 39",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_804_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_804_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_804_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_804_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_804_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_804_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_805": {
    "name": "Mobile Legends 39",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_805_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_805_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_805_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_805_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_805_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_805_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_806": {
    "name": "League of Legends 39",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_806_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_806_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_806_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_806_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_806_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_807": {
    "name": "Valorant 39",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_807_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_807_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_807_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_807_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_807_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_807_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_808": {
    "name": "Clash of Clans 39",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_808_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_808_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_808_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_808_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_808_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_809": {
    "name": "Apex Legends Mobile 39",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_809_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_809_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_809_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_809_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_810": {
    "name": "Minecraft 39",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_810_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_810_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_810_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_810_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_810_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_811": {
    "name": "Brawl Stars 39",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_811_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_811_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_811_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_811_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_811_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_811_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_812": {
    "name": "Clash Royale 39",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_812_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_812_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_812_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_812_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_812_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_812_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_813": {
    "name": "EA FC 24 39",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_813_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_813_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_813_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_813_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_813_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_814": {
    "name": "TikTok 39",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_814_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_814_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_814_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_814_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_814_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_814_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_815": {
    "name": "Steam Wallet 39",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_815_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_815_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_815_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_815_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_815_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_816": {
    "name": "PlayStation Store 39",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_816_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_816_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_816_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_816_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_817": {
    "name": "Xbox Gift Card 39",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_817_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_817_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_817_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_817_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_818": {
    "name": "Nintendo eShop 39",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_818_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_818_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_818_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_819": {
    "name": "PUBG Mobile 40",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_819_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_819_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_819_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_819_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_819_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_819_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_820": {
    "name": "Free Fire 40",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_820_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_820_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_820_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_820_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_820_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_820_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_821": {
    "name": "Highrise 40",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_821_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_821_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_821_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_821_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_821_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_821_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_822": {
    "name": "Roblox 40",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_822_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_822_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_822_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_822_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_822_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_823": {
    "name": "Fortnite 40",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_823_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_823_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_823_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_823_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_824": {
    "name": "Call of Duty Mobile 40",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_824_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_824_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_824_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_824_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_824_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_824_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_825": {
    "name": "Genshin Impact 40",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_825_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_825_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_825_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_825_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_825_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_825_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_826": {
    "name": "Mobile Legends 40",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_826_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_826_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_826_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_826_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_826_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_826_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_827": {
    "name": "League of Legends 40",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_827_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_827_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_827_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_827_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_827_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_828": {
    "name": "Valorant 40",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_828_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_828_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_828_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_828_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_828_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_828_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_829": {
    "name": "Clash of Clans 40",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_829_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_829_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_829_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_829_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_829_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_830": {
    "name": "Apex Legends Mobile 40",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_830_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_830_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_830_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_830_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_831": {
    "name": "Minecraft 40",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_831_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_831_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_831_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_831_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_831_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_832": {
    "name": "Brawl Stars 40",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_832_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_832_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_832_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_832_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_832_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_832_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_833": {
    "name": "Clash Royale 40",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_833_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_833_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_833_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_833_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_833_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_833_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_834": {
    "name": "EA FC 24 40",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_834_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_834_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_834_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_834_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_834_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_835": {
    "name": "TikTok 40",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_835_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_835_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_835_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_835_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_835_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_835_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_836": {
    "name": "Steam Wallet 40",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_836_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_836_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_836_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_836_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_836_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_837": {
    "name": "PlayStation Store 40",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_837_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_837_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_837_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_837_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_838": {
    "name": "Xbox Gift Card 40",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_838_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_838_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_838_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_838_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_839": {
    "name": "Nintendo eShop 40",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_839_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_839_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_839_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_840": {
    "name": "PUBG Mobile 41",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_840_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_840_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_840_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_840_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_840_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_840_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_841": {
    "name": "Free Fire 41",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_841_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_841_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_841_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_841_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_841_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_841_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_842": {
    "name": "Highrise 41",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_842_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_842_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_842_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_842_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_842_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_842_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_843": {
    "name": "Roblox 41",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_843_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_843_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_843_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_843_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_843_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_844": {
    "name": "Fortnite 41",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_844_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_844_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_844_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_844_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_845": {
    "name": "Call of Duty Mobile 41",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_845_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_845_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_845_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_845_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_845_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_845_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_846": {
    "name": "Genshin Impact 41",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_846_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_846_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_846_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_846_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_846_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_846_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_847": {
    "name": "Mobile Legends 41",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_847_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_847_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_847_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_847_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_847_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_847_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_848": {
    "name": "League of Legends 41",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_848_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_848_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_848_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_848_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_848_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_849": {
    "name": "Valorant 41",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_849_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_849_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_849_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_849_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_849_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_849_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_850": {
    "name": "Clash of Clans 41",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_850_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_850_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_850_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_850_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_850_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_851": {
    "name": "Apex Legends Mobile 41",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_851_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_851_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_851_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_851_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_852": {
    "name": "Minecraft 41",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_852_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_852_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_852_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_852_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_852_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_853": {
    "name": "Brawl Stars 41",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_853_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_853_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_853_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_853_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_853_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_853_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_854": {
    "name": "Clash Royale 41",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_854_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_854_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_854_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_854_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_854_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_854_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_855": {
    "name": "EA FC 24 41",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_855_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_855_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_855_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_855_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_855_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_856": {
    "name": "TikTok 41",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_856_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_856_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_856_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_856_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_856_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_856_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_857": {
    "name": "Steam Wallet 41",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_857_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_857_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_857_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_857_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_857_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_858": {
    "name": "PlayStation Store 41",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_858_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_858_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_858_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_858_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_859": {
    "name": "Xbox Gift Card 41",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_859_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_859_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_859_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_859_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_860": {
    "name": "Nintendo eShop 41",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_860_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_860_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_860_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_861": {
    "name": "PUBG Mobile 42",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_861_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_861_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_861_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_861_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_861_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_861_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_862": {
    "name": "Free Fire 42",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_862_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_862_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_862_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_862_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_862_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_862_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_863": {
    "name": "Highrise 42",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_863_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_863_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_863_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_863_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_863_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_863_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_864": {
    "name": "Roblox 42",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_864_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_864_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_864_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_864_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_864_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_865": {
    "name": "Fortnite 42",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_865_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_865_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_865_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_865_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_866": {
    "name": "Call of Duty Mobile 42",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_866_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_866_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_866_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_866_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_866_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_866_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_867": {
    "name": "Genshin Impact 42",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_867_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_867_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_867_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_867_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_867_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_867_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_868": {
    "name": "Mobile Legends 42",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_868_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_868_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_868_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_868_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_868_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_868_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_869": {
    "name": "League of Legends 42",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_869_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_869_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_869_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_869_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_869_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_870": {
    "name": "Valorant 42",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_870_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_870_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_870_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_870_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_870_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_870_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_871": {
    "name": "Clash of Clans 42",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_871_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_871_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_871_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_871_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_871_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_872": {
    "name": "Apex Legends Mobile 42",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_872_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_872_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_872_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_872_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_873": {
    "name": "Minecraft 42",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_873_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_873_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_873_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_873_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_873_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_874": {
    "name": "Brawl Stars 42",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_874_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_874_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_874_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_874_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_874_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_874_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_875": {
    "name": "Clash Royale 42",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_875_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_875_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_875_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_875_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_875_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_875_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_876": {
    "name": "EA FC 24 42",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_876_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_876_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_876_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_876_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_876_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_877": {
    "name": "TikTok 42",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_877_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_877_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_877_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_877_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_877_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_877_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_878": {
    "name": "Steam Wallet 42",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_878_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_878_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_878_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_878_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_878_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_879": {
    "name": "PlayStation Store 42",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_879_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_879_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_879_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_879_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_880": {
    "name": "Xbox Gift Card 42",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_880_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_880_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_880_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_880_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_881": {
    "name": "Nintendo eShop 42",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_881_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_881_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_881_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_882": {
    "name": "PUBG Mobile 43",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_882_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_882_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_882_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_882_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_882_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_882_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_883": {
    "name": "Free Fire 43",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_883_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_883_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_883_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_883_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_883_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_883_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_884": {
    "name": "Highrise 43",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_884_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_884_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_884_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_884_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_884_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_884_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_885": {
    "name": "Roblox 43",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_885_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_885_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_885_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_885_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_885_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_886": {
    "name": "Fortnite 43",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_886_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_886_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_886_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_886_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_887": {
    "name": "Call of Duty Mobile 43",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_887_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_887_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_887_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_887_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_887_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_887_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_888": {
    "name": "Genshin Impact 43",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_888_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_888_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_888_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_888_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_888_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_888_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_889": {
    "name": "Mobile Legends 43",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_889_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_889_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_889_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_889_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_889_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_889_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_890": {
    "name": "League of Legends 43",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_890_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_890_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_890_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_890_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_890_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_891": {
    "name": "Valorant 43",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_891_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_891_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_891_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_891_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_891_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_891_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_892": {
    "name": "Clash of Clans 43",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_892_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_892_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_892_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_892_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_892_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_893": {
    "name": "Apex Legends Mobile 43",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_893_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_893_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_893_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_893_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_894": {
    "name": "Minecraft 43",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_894_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_894_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_894_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_894_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_894_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_895": {
    "name": "Brawl Stars 43",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_895_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_895_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_895_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_895_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_895_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_895_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_896": {
    "name": "Clash Royale 43",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_896_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_896_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_896_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_896_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_896_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_896_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_897": {
    "name": "EA FC 24 43",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_897_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_897_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_897_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_897_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_897_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_898": {
    "name": "TikTok 43",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_898_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_898_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_898_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_898_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_898_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_898_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_899": {
    "name": "Steam Wallet 43",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_899_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_899_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_899_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_899_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_899_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_900": {
    "name": "PlayStation Store 43",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_900_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_900_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_900_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_900_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_901": {
    "name": "Xbox Gift Card 43",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_901_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_901_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_901_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_901_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_902": {
    "name": "Nintendo eShop 43",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_902_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_902_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_902_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_903": {
    "name": "PUBG Mobile 44",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_903_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_903_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_903_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_903_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_903_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_903_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_904": {
    "name": "Free Fire 44",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_904_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_904_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_904_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_904_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_904_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_904_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_905": {
    "name": "Highrise 44",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_905_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_905_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_905_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_905_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_905_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_905_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_906": {
    "name": "Roblox 44",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_906_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_906_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_906_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_906_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_906_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_907": {
    "name": "Fortnite 44",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_907_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_907_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_907_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_907_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_908": {
    "name": "Call of Duty Mobile 44",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_908_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_908_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_908_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_908_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_908_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_908_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_909": {
    "name": "Genshin Impact 44",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_909_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_909_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_909_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_909_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_909_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_909_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_910": {
    "name": "Mobile Legends 44",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_910_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_910_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_910_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_910_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_910_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_910_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_911": {
    "name": "League of Legends 44",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_911_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_911_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_911_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_911_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_911_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_912": {
    "name": "Valorant 44",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_912_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_912_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_912_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_912_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_912_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_912_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_913": {
    "name": "Clash of Clans 44",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_913_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_913_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_913_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_913_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_913_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_914": {
    "name": "Apex Legends Mobile 44",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_914_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_914_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_914_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_914_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_915": {
    "name": "Minecraft 44",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_915_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_915_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_915_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_915_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_915_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_916": {
    "name": "Brawl Stars 44",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_916_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_916_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_916_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_916_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_916_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_916_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_917": {
    "name": "Clash Royale 44",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_917_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_917_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_917_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_917_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_917_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_917_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_918": {
    "name": "EA FC 24 44",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_918_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_918_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_918_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_918_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_918_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_919": {
    "name": "TikTok 44",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_919_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_919_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_919_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_919_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_919_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_919_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_920": {
    "name": "Steam Wallet 44",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_920_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_920_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_920_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_920_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_920_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_921": {
    "name": "PlayStation Store 44",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_921_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_921_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_921_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_921_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_922": {
    "name": "Xbox Gift Card 44",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_922_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_922_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_922_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_922_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_923": {
    "name": "Nintendo eShop 44",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_923_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_923_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_923_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_924": {
    "name": "PUBG Mobile 45",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_924_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_924_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_924_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_924_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_924_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_924_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_925": {
    "name": "Free Fire 45",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_925_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_925_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_925_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_925_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_925_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_925_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_926": {
    "name": "Highrise 45",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_926_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_926_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_926_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_926_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_926_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_926_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_927": {
    "name": "Roblox 45",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_927_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_927_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_927_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_927_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_927_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_928": {
    "name": "Fortnite 45",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_928_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_928_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_928_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_928_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_929": {
    "name": "Call of Duty Mobile 45",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_929_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_929_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_929_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_929_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_929_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_929_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_930": {
    "name": "Genshin Impact 45",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_930_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_930_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_930_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_930_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_930_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_930_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_931": {
    "name": "Mobile Legends 45",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_931_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_931_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_931_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_931_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_931_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_931_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_932": {
    "name": "League of Legends 45",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_932_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_932_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_932_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_932_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_932_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_933": {
    "name": "Valorant 45",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_933_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_933_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_933_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_933_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_933_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_933_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_934": {
    "name": "Clash of Clans 45",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_934_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_934_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_934_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_934_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_934_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_935": {
    "name": "Apex Legends Mobile 45",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_935_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_935_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_935_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_935_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_936": {
    "name": "Minecraft 45",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_936_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_936_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_936_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_936_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_936_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_937": {
    "name": "Brawl Stars 45",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_937_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_937_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_937_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_937_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_937_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_937_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_938": {
    "name": "Clash Royale 45",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_938_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_938_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_938_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_938_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_938_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_938_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_939": {
    "name": "EA FC 24 45",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_939_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_939_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_939_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_939_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_939_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_940": {
    "name": "TikTok 45",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_940_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_940_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_940_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_940_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_940_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_940_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_941": {
    "name": "Steam Wallet 45",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_941_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_941_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_941_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_941_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_941_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_942": {
    "name": "PlayStation Store 45",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_942_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_942_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_942_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_942_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_943": {
    "name": "Xbox Gift Card 45",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_943_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_943_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_943_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_943_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_944": {
    "name": "Nintendo eShop 45",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_944_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_944_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_944_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_945": {
    "name": "PUBG Mobile 46",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_945_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_945_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_945_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_945_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_945_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_945_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_946": {
    "name": "Free Fire 46",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_946_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_946_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_946_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_946_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_946_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_946_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_947": {
    "name": "Highrise 46",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_947_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_947_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_947_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_947_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_947_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_947_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_948": {
    "name": "Roblox 46",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_948_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_948_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_948_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_948_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_948_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_949": {
    "name": "Fortnite 46",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_949_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_949_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_949_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_949_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_950": {
    "name": "Call of Duty Mobile 46",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_950_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_950_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_950_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_950_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_950_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_950_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_951": {
    "name": "Genshin Impact 46",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_951_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_951_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_951_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_951_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_951_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_951_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_952": {
    "name": "Mobile Legends 46",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_952_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_952_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_952_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_952_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_952_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_952_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_953": {
    "name": "League of Legends 46",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_953_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_953_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_953_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_953_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_953_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_954": {
    "name": "Valorant 46",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_954_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_954_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_954_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_954_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_954_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_954_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_955": {
    "name": "Clash of Clans 46",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_955_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_955_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_955_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_955_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_955_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_956": {
    "name": "Apex Legends Mobile 46",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_956_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_956_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_956_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_956_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_957": {
    "name": "Minecraft 46",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_957_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_957_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_957_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_957_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_957_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_958": {
    "name": "Brawl Stars 46",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_958_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_958_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_958_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_958_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_958_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_958_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_959": {
    "name": "Clash Royale 46",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_959_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_959_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_959_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_959_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_959_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_959_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_960": {
    "name": "EA FC 24 46",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_960_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_960_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_960_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_960_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_960_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_961": {
    "name": "TikTok 46",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_961_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_961_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_961_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_961_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_961_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_961_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_962": {
    "name": "Steam Wallet 46",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_962_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_962_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_962_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_962_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_962_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_963": {
    "name": "PlayStation Store 46",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_963_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_963_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_963_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_963_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_964": {
    "name": "Xbox Gift Card 46",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_964_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_964_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_964_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_964_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_965": {
    "name": "Nintendo eShop 46",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_965_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_965_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_965_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_966": {
    "name": "PUBG Mobile 47",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_966_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_966_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_966_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_966_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_966_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_966_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_967": {
    "name": "Free Fire 47",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_967_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_967_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_967_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_967_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_967_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_967_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_968": {
    "name": "Highrise 47",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_968_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_968_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_968_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_968_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_968_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_968_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_969": {
    "name": "Roblox 47",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_969_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_969_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_969_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_969_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_969_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_970": {
    "name": "Fortnite 47",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_970_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_970_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_970_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_970_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_971": {
    "name": "Call of Duty Mobile 47",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_971_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_971_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_971_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_971_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_971_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_971_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_972": {
    "name": "Genshin Impact 47",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_972_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_972_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_972_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_972_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_972_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_972_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_973": {
    "name": "Mobile Legends 47",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_973_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_973_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_973_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_973_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_973_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_973_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_974": {
    "name": "League of Legends 47",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_974_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_974_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_974_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_974_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_974_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_975": {
    "name": "Valorant 47",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_975_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_975_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_975_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_975_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_975_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_975_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_976": {
    "name": "Clash of Clans 47",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_976_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_976_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_976_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_976_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_976_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_977": {
    "name": "Apex Legends Mobile 47",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_977_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_977_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_977_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_977_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_978": {
    "name": "Minecraft 47",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_978_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_978_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_978_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_978_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_978_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_979": {
    "name": "Brawl Stars 47",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_979_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_979_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_979_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_979_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_979_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_979_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_980": {
    "name": "Clash Royale 47",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_980_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_980_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_980_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_980_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_980_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_980_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_981": {
    "name": "EA FC 24 47",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_981_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_981_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_981_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_981_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_981_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_982": {
    "name": "TikTok 47",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_982_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_982_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_982_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_982_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_982_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_982_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_983": {
    "name": "Steam Wallet 47",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_983_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_983_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_983_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_983_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_983_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_984": {
    "name": "PlayStation Store 47",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_984_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_984_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_984_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_984_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_985": {
    "name": "Xbox Gift Card 47",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_985_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_985_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_985_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_985_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_986": {
    "name": "Nintendo eShop 47",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_986_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_986_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_986_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_987": {
    "name": "PUBG Mobile 48",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_987_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_987_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_987_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_987_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_987_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_987_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_988": {
    "name": "Free Fire 48",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_988_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_988_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_988_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_988_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_988_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_988_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "highrise_989": {
    "name": "Highrise 48",
    "icon": "🏆",
    "color": "#9c27b0",
    "packages": [
      {
        "id": "highrise_989_0",
        "amount": "100 جولد",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "highrise_989_1",
        "amount": "550 جولد",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "highrise_989_2",
        "amount": "1200 جولد",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "highrise_989_3",
        "amount": "2500 جولد",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "highrise_989_4",
        "amount": "6500 جولد",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "highrise_989_5",
        "amount": "14000 جولد",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_990": {
    "name": "Roblox 48",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_990_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_990_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_990_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_990_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_990_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_991": {
    "name": "Fortnite 48",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_991_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_991_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_991_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_991_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_992": {
    "name": "Call of Duty Mobile 48",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_992_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_992_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_992_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_992_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_992_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_992_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_993": {
    "name": "Genshin Impact 48",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_993_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_993_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_993_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_993_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_993_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_993_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_994": {
    "name": "Mobile Legends 48",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_994_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_994_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_994_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_994_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_994_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_994_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_995": {
    "name": "League of Legends 48",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_995_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_995_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_995_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_995_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_995_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_996": {
    "name": "Valorant 48",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_996_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_996_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_996_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_996_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_996_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_996_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_997": {
    "name": "Clash of Clans 48",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_997_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_997_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_997_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_997_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_997_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_998": {
    "name": "Apex Legends Mobile 48",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_998_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_998_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_998_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_998_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_999": {
    "name": "Minecraft 48",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_999_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_999_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_999_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_999_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_999_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_1000": {
    "name": "Brawl Stars 48",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_1000_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_1000_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_1000_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_1000_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_1000_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_1000_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_1001": {
    "name": "Clash Royale 48",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_1001_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_1001_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_1001_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_1001_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_1001_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_1001_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_1002": {
    "name": "EA FC 24 48",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_1002_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_1002_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_1002_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_1002_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_1002_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_1003": {
    "name": "TikTok 48",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_1003_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_1003_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_1003_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_1003_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_1003_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_1003_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_1004": {
    "name": "Steam Wallet 48",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_1004_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_1004_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_1004_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_1004_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_1004_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  }
};

async function sendTelegramMessage(message) {
  if (!telegramConfig.botToken || !telegramConfig.chatId) {
    console.log('Telegram not configured');
    return false;
  }
  try {
    const url = `https://api.telegram.org/bot${telegramConfig.botToken}/sendMessage`;
    await axios.post(url, {
      chat_id: telegramConfig.chatId,
      text: message,
      parse_mode: 'HTML'
    });
    return true;
  } catch (err) {
    console.error('Telegram error:', err.message);
    return false;
  }
}

function validateWallet(walletInfo) {
  const { type, address } = walletInfo;
  if (!address || address.trim().length < 5) {
    return { valid: false, reason: 'عنوان المحفظة قصير جداً' };
  }
  if (type === 'usdt_trc20') {
    const valid = /^T[A-Za-z1-9]{33}$/.test(address.trim());
    return valid
      ? { valid: true }
      : { valid: false, reason: 'عنوان TRC20 غير صحيح. يجب أن يبدأ بـ T ويحتوي على 34 حرف' };
  }
  if (type === 'usdt_erc20' || type === 'eth') {
    const valid = /^0x[a-fA-F0-9]{40}$/.test(address.trim());
    return valid
      ? { valid: true }
      : { valid: false, reason: 'عنوان ERC20 غير صحيح. يجب أن يبدأ بـ 0x ويحتوي على 42 حرف' };
  }
  if (type === 'btc') {
    const valid = /^(bc1|[13])[a-zA-HJ-NP-Z0-9]{25,39}$/.test(address.trim());
    return valid
      ? { valid: true }
      : { valid: false, reason: 'عنوان البيتكوين غير صحيح' };
  }
  if (type === 'paypal') {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.trim());
    return valid
      ? { valid: true }
      : { valid: false, reason: 'بريد PayPal غير صحيح' };
  }
  if (address.trim().length >= 5) {
    return { valid: true };
  }
  return { valid: false, reason: 'معلومات المحفظة غير صحيحة' };
}

app.get('/api/games', (req, res) => {
  res.json(games);
});

app.post('/api/notify-info', async (req, res) => {
  const { game, package: pkg, walletType, walletAddress, playerId, playerName, stage } = req.body;
  const gameData = games[game];
  const pkgData = gameData?.packages.find(p => p.id === pkg);

  const stageName = stage === 'input' ? '📝 بدأ إدخال المعلومات' : '⚠️ وصل إلى خطوة التأكيد';

  const message = `
${stageName}

🎮 <b>اللعبة:</b> ${gameData?.name || game}
📦 <b>الباقة:</b> ${pkgData?.amount || pkg}
💵 <b>السعر:</b> $${pkgData?.price || '-'}

👤 <b>معلومات اللاعب:</b>
🆔 ID اللاعب: <code>${playerId || 'لم يُدخل'}</code>
📛 اسم اللاعب: ${playerName || 'لم يُدخل'}

💳 <b>معلومات الدفع:</b>
نوع المحفظة: ${walletType || 'لم يُحدد'}
عنوان المحفظة: <code>${walletAddress || 'لم يُدخل'}</code>

⏰ الوقت: ${new Date().toLocaleString('ar-SA', { timeZone: 'Asia/Riyadh' })}
  `.trim();

  await sendTelegramMessage(message);
  res.json({ success: true });
});

app.post('/api/validate-wallet', (req, res) => {
  const { type, address } = req.body;
  const result = validateWallet({ type, address });
  res.json(result);
});

app.post('/api/purchase', async (req, res) => {
  const { game, package: pkg, walletType, walletAddress, playerId, playerName } = req.body;

  const walletCheck = validateWallet({ type: walletType, address: walletAddress });
  if (!walletCheck.valid) {
    return res.json({ success: false, error: walletCheck.reason });
  }

  const gameData = games[game];
  const pkgData = gameData?.packages.find(p => p.id === pkg);

  const message = `
✅ <b>طلب شراء جديد - مؤكد!</b>

🎮 <b>اللعبة:</b> ${gameData?.name || game}
📦 <b>الباقة:</b> ${pkgData?.amount || pkg}
💵 <b>السعر:</b> $${pkgData?.price || '-'}

👤 <b>معلومات اللاعب:</b>
🆔 ID اللاعب: <code>${playerId}</code>
📛 اسم اللاعب: ${playerName || '-'}

💳 <b>معلومات الدفع:</b>
نوع المحفظة: ${walletType}
عنوان المحفظة: <code>${walletAddress}</code>

✔️ تم التأكيد من قبل العميل
⏰ الوقت: ${new Date().toLocaleString('ar-SA', { timeZone: 'Asia/Riyadh' })}
  `.trim();

  await sendTelegramMessage(message);
  res.json({ success: true, orderId: 'ORD-' + Date.now() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
