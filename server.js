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
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire": {
    "name": "Free Fire",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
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
  "pubgmobile_20": {
    "name": "PUBG Mobile 2",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_20_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_20_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_20_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_20_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_20_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_20_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_21": {
    "name": "Free Fire 2",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_21_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_21_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_21_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_21_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_21_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_21_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_22": {
    "name": "Roblox 2",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_22_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_22_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_22_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_22_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_22_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_23": {
    "name": "Fortnite 2",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_23_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_23_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_23_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_23_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_24": {
    "name": "Call of Duty Mobile 2",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_24_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_24_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_24_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_24_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_24_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_24_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_25": {
    "name": "Genshin Impact 2",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_25_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_25_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_25_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_25_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_25_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_25_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_26": {
    "name": "Mobile Legends 2",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_26_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_26_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_26_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_26_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_26_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_26_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_27": {
    "name": "League of Legends 2",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_27_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_27_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_27_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_27_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_27_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_28": {
    "name": "Valorant 2",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_28_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_28_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_28_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_28_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_28_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_28_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_29": {
    "name": "Clash of Clans 2",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_29_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_29_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_29_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_29_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_29_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_30": {
    "name": "Apex Legends Mobile 2",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_30_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_30_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_30_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_30_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_31": {
    "name": "Minecraft 2",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_31_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_31_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_31_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_31_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_31_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_32": {
    "name": "Brawl Stars 2",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_32_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_32_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_32_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_32_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_32_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_32_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_33": {
    "name": "Clash Royale 2",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_33_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_33_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_33_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_33_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_33_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_33_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_34": {
    "name": "EA FC 24 2",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_34_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_34_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_34_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_34_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_34_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_35": {
    "name": "TikTok 2",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_35_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_35_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_35_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_35_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_35_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_35_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_36": {
    "name": "Steam Wallet 2",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_36_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_36_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_36_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_36_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_36_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_37": {
    "name": "PlayStation Store 2",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_37_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_37_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_37_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_37_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_38": {
    "name": "Xbox Gift Card 2",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_38_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_38_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_38_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_38_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_39": {
    "name": "Nintendo eShop 2",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_39_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_39_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_39_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_40": {
    "name": "PUBG Mobile 3",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_40_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_40_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_40_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_40_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_40_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_40_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_41": {
    "name": "Free Fire 3",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_41_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_41_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_41_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_41_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_41_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_41_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_42": {
    "name": "Roblox 3",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_42_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_42_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_42_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_42_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_42_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_43": {
    "name": "Fortnite 3",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_43_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_43_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_43_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_43_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_44": {
    "name": "Call of Duty Mobile 3",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_44_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_44_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_44_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_44_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_44_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_44_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_45": {
    "name": "Genshin Impact 3",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_45_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_45_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_45_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_45_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_45_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_45_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_46": {
    "name": "Mobile Legends 3",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_46_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_46_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_46_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_46_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_46_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_46_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_47": {
    "name": "League of Legends 3",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_47_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_47_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_47_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_47_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_47_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_48": {
    "name": "Valorant 3",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_48_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_48_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_48_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_48_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_48_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_48_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_49": {
    "name": "Clash of Clans 3",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_49_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_49_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_49_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_49_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_49_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_50": {
    "name": "Apex Legends Mobile 3",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_50_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_50_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_50_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_50_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_51": {
    "name": "Minecraft 3",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_51_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_51_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_51_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_51_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_51_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_52": {
    "name": "Brawl Stars 3",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_52_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_52_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_52_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_52_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_52_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_52_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_53": {
    "name": "Clash Royale 3",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_53_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_53_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_53_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_53_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_53_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_53_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_54": {
    "name": "EA FC 24 3",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_54_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_54_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_54_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_54_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_54_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_55": {
    "name": "TikTok 3",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_55_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_55_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_55_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_55_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_55_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_55_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_56": {
    "name": "Steam Wallet 3",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_56_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_56_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_56_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_56_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_56_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_57": {
    "name": "PlayStation Store 3",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_57_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_57_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_57_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_57_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_58": {
    "name": "Xbox Gift Card 3",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_58_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_58_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_58_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_58_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_59": {
    "name": "Nintendo eShop 3",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_59_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_59_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_59_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_60": {
    "name": "PUBG Mobile 4",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_60_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_60_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_60_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_60_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_60_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_60_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_61": {
    "name": "Free Fire 4",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_61_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_61_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_61_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_61_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_61_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_61_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_62": {
    "name": "Roblox 4",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_62_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_62_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_62_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_62_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_62_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_63": {
    "name": "Fortnite 4",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_63_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_63_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_63_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_63_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_64": {
    "name": "Call of Duty Mobile 4",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_64_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_64_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_64_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_64_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_64_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_64_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_65": {
    "name": "Genshin Impact 4",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_65_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_65_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_65_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_65_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_65_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_65_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_66": {
    "name": "Mobile Legends 4",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_66_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_66_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_66_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_66_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_66_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_66_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_67": {
    "name": "League of Legends 4",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_67_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_67_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_67_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_67_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_67_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_68": {
    "name": "Valorant 4",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_68_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_68_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_68_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_68_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_68_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_68_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_69": {
    "name": "Clash of Clans 4",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_69_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_69_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_69_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_69_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_69_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_70": {
    "name": "Apex Legends Mobile 4",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_70_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_70_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_70_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_70_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_71": {
    "name": "Minecraft 4",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_71_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_71_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_71_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_71_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_71_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_72": {
    "name": "Brawl Stars 4",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_72_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_72_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_72_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_72_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_72_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_72_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_73": {
    "name": "Clash Royale 4",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_73_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_73_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_73_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_73_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_73_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_73_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_74": {
    "name": "EA FC 24 4",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_74_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_74_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_74_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_74_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_74_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_75": {
    "name": "TikTok 4",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_75_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_75_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_75_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_75_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_75_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_75_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_76": {
    "name": "Steam Wallet 4",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_76_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_76_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_76_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_76_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_76_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_77": {
    "name": "PlayStation Store 4",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_77_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_77_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_77_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_77_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_78": {
    "name": "Xbox Gift Card 4",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_78_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_78_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_78_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_78_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_79": {
    "name": "Nintendo eShop 4",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_79_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_79_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_79_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_80": {
    "name": "PUBG Mobile 5",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_80_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_80_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_80_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_80_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_80_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_80_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_81": {
    "name": "Free Fire 5",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_81_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_81_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_81_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_81_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_81_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_81_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_82": {
    "name": "Roblox 5",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_82_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_82_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_82_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_82_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_82_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_83": {
    "name": "Fortnite 5",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_83_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_83_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_83_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_83_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_84": {
    "name": "Call of Duty Mobile 5",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_84_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_84_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_84_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_84_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_84_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_84_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_85": {
    "name": "Genshin Impact 5",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_85_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_85_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_85_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_85_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_85_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_85_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_86": {
    "name": "Mobile Legends 5",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_86_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_86_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_86_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_86_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_86_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_86_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_87": {
    "name": "League of Legends 5",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_87_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_87_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_87_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_87_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_87_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_88": {
    "name": "Valorant 5",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_88_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_88_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_88_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_88_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_88_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_88_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_89": {
    "name": "Clash of Clans 5",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_89_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_89_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_89_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_89_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_89_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_90": {
    "name": "Apex Legends Mobile 5",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_90_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_90_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_90_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_90_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_91": {
    "name": "Minecraft 5",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_91_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_91_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_91_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_91_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_91_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_92": {
    "name": "Brawl Stars 5",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_92_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_92_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_92_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_92_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_92_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_92_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_93": {
    "name": "Clash Royale 5",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_93_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_93_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_93_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_93_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_93_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_93_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_94": {
    "name": "EA FC 24 5",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_94_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_94_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_94_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_94_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_94_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_95": {
    "name": "TikTok 5",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_95_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_95_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_95_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_95_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_95_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_95_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_96": {
    "name": "Steam Wallet 5",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_96_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_96_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_96_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_96_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_96_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_97": {
    "name": "PlayStation Store 5",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_97_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_97_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_97_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_97_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_98": {
    "name": "Xbox Gift Card 5",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_98_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_98_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_98_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_98_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_99": {
    "name": "Nintendo eShop 5",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_99_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_99_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_99_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_100": {
    "name": "PUBG Mobile 6",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_100_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_100_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_100_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_100_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_100_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_100_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_101": {
    "name": "Free Fire 6",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_101_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_101_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_101_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_101_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_101_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_101_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_102": {
    "name": "Roblox 6",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_102_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_102_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_102_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_102_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_102_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_103": {
    "name": "Fortnite 6",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_103_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_103_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_103_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_103_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_104": {
    "name": "Call of Duty Mobile 6",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_104_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_104_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_104_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_104_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_104_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_104_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_105": {
    "name": "Genshin Impact 6",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_105_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_105_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_105_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_105_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_105_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_105_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_106": {
    "name": "Mobile Legends 6",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_106_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_106_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_106_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_106_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_106_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_106_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_107": {
    "name": "League of Legends 6",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_107_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_107_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_107_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_107_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_107_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_108": {
    "name": "Valorant 6",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_108_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_108_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_108_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_108_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_108_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_108_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_109": {
    "name": "Clash of Clans 6",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_109_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_109_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_109_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_109_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_109_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_110": {
    "name": "Apex Legends Mobile 6",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_110_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_110_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_110_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_110_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_111": {
    "name": "Minecraft 6",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_111_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_111_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_111_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_111_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_111_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_112": {
    "name": "Brawl Stars 6",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_112_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_112_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_112_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_112_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_112_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_112_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_113": {
    "name": "Clash Royale 6",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_113_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_113_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_113_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_113_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_113_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_113_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_114": {
    "name": "EA FC 24 6",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_114_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_114_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_114_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_114_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_114_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_115": {
    "name": "TikTok 6",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_115_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_115_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_115_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_115_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_115_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_115_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_116": {
    "name": "Steam Wallet 6",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_116_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_116_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_116_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_116_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_116_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_117": {
    "name": "PlayStation Store 6",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_117_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_117_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_117_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_117_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_118": {
    "name": "Xbox Gift Card 6",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_118_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_118_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_118_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_118_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_119": {
    "name": "Nintendo eShop 6",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_119_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_119_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_119_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_120": {
    "name": "PUBG Mobile 7",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_120_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_120_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_120_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_120_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_120_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_120_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_121": {
    "name": "Free Fire 7",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_121_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_121_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_121_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_121_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_121_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_121_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_122": {
    "name": "Roblox 7",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_122_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_122_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_122_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_122_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_122_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_123": {
    "name": "Fortnite 7",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_123_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_123_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_123_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_123_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_124": {
    "name": "Call of Duty Mobile 7",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_124_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_124_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_124_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_124_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_124_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_124_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_125": {
    "name": "Genshin Impact 7",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_125_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_125_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_125_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_125_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_125_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_125_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_126": {
    "name": "Mobile Legends 7",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_126_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_126_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_126_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_126_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_126_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_126_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_127": {
    "name": "League of Legends 7",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_127_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_127_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_127_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_127_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_127_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_128": {
    "name": "Valorant 7",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_128_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_128_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_128_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_128_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_128_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_128_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_129": {
    "name": "Clash of Clans 7",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_129_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_129_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_129_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_129_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_129_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_130": {
    "name": "Apex Legends Mobile 7",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_130_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_130_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_130_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_130_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_131": {
    "name": "Minecraft 7",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_131_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_131_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_131_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_131_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_131_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_132": {
    "name": "Brawl Stars 7",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_132_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_132_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_132_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_132_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_132_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_132_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_133": {
    "name": "Clash Royale 7",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_133_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_133_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_133_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_133_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_133_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_133_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_134": {
    "name": "EA FC 24 7",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_134_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_134_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_134_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_134_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_134_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_135": {
    "name": "TikTok 7",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_135_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_135_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_135_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_135_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_135_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_135_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_136": {
    "name": "Steam Wallet 7",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_136_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_136_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_136_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_136_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_136_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_137": {
    "name": "PlayStation Store 7",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_137_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_137_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_137_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_137_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_138": {
    "name": "Xbox Gift Card 7",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_138_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_138_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_138_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_138_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_139": {
    "name": "Nintendo eShop 7",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_139_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_139_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_139_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_140": {
    "name": "PUBG Mobile 8",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_140_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_140_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_140_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_140_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_140_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_140_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_141": {
    "name": "Free Fire 8",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_141_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_141_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_141_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_141_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_141_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_141_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_142": {
    "name": "Roblox 8",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_142_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_142_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_142_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_142_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_142_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_143": {
    "name": "Fortnite 8",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_143_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_143_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_143_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_143_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_144": {
    "name": "Call of Duty Mobile 8",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_144_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_144_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_144_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_144_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_144_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_144_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_145": {
    "name": "Genshin Impact 8",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_145_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_145_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_145_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_145_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_145_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_145_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_146": {
    "name": "Mobile Legends 8",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_146_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_146_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_146_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_146_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_146_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_146_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_147": {
    "name": "League of Legends 8",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_147_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_147_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_147_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_147_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_147_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_148": {
    "name": "Valorant 8",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_148_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_148_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_148_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_148_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_148_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_148_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_149": {
    "name": "Clash of Clans 8",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_149_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_149_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_149_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_149_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_149_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_150": {
    "name": "Apex Legends Mobile 8",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_150_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_150_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_150_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_150_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_151": {
    "name": "Minecraft 8",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_151_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_151_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_151_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_151_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_151_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_152": {
    "name": "Brawl Stars 8",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_152_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_152_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_152_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_152_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_152_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_152_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_153": {
    "name": "Clash Royale 8",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_153_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_153_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_153_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_153_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_153_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_153_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_154": {
    "name": "EA FC 24 8",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_154_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_154_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_154_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_154_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_154_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_155": {
    "name": "TikTok 8",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_155_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_155_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_155_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_155_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_155_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_155_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_156": {
    "name": "Steam Wallet 8",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_156_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_156_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_156_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_156_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_156_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_157": {
    "name": "PlayStation Store 8",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_157_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_157_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_157_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_157_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_158": {
    "name": "Xbox Gift Card 8",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_158_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_158_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_158_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_158_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_159": {
    "name": "Nintendo eShop 8",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_159_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_159_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_159_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_160": {
    "name": "PUBG Mobile 9",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_160_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_160_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_160_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_160_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_160_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_160_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_161": {
    "name": "Free Fire 9",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_161_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_161_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_161_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_161_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_161_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_161_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_162": {
    "name": "Roblox 9",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_162_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_162_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_162_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_162_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_162_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_163": {
    "name": "Fortnite 9",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_163_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_163_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_163_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_163_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_164": {
    "name": "Call of Duty Mobile 9",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_164_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_164_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_164_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_164_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_164_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_164_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_165": {
    "name": "Genshin Impact 9",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_165_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_165_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_165_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_165_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_165_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_165_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_166": {
    "name": "Mobile Legends 9",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_166_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_166_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_166_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_166_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_166_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_166_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_167": {
    "name": "League of Legends 9",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_167_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_167_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_167_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_167_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_167_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_168": {
    "name": "Valorant 9",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_168_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_168_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_168_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_168_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_168_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_168_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_169": {
    "name": "Clash of Clans 9",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_169_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_169_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_169_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_169_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_169_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_170": {
    "name": "Apex Legends Mobile 9",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_170_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_170_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_170_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_170_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_171": {
    "name": "Minecraft 9",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_171_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_171_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_171_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_171_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_171_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_172": {
    "name": "Brawl Stars 9",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_172_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_172_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_172_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_172_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_172_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_172_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_173": {
    "name": "Clash Royale 9",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_173_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_173_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_173_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_173_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_173_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_173_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_174": {
    "name": "EA FC 24 9",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_174_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_174_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_174_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_174_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_174_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_175": {
    "name": "TikTok 9",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_175_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_175_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_175_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_175_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_175_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_175_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_176": {
    "name": "Steam Wallet 9",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_176_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_176_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_176_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_176_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_176_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_177": {
    "name": "PlayStation Store 9",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_177_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_177_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_177_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_177_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_178": {
    "name": "Xbox Gift Card 9",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_178_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_178_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_178_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_178_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_179": {
    "name": "Nintendo eShop 9",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_179_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_179_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_179_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      }
    ]
  },
  "pubgmobile_180": {
    "name": "PUBG Mobile 10",
    "icon": "🎮",
    "color": "#f5a623",
    "packages": [
      {
        "id": "pubgmobile_180_0",
        "amount": "60 UC",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_180_1",
        "amount": "325 UC",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_180_2",
        "amount": "660 UC",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_180_3",
        "amount": "1800 UC",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_180_4",
        "amount": "3850 UC",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "pubgmobile_180_5",
        "amount": "8100 UC",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "freefire_181": {
    "name": "Free Fire 10",
    "icon": "💎",
    "color": "#ff5722",
    "packages": [
      {
        "id": "freefire_181_0",
        "amount": "100 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "freefire_181_1",
        "amount": "310 Diamonds",
        "price": 2.99,
        "currency": "USD"
      },
      {
        "id": "freefire_181_2",
        "amount": "520 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "freefire_181_3",
        "amount": "1060 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "freefire_181_4",
        "amount": "2180 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "freefire_181_5",
        "amount": "5600 Diamonds",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "roblox_182": {
    "name": "Roblox 10",
    "icon": "🟥",
    "color": "#ef4444",
    "packages": [
      {
        "id": "roblox_182_0",
        "amount": "400 Robux",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "roblox_182_1",
        "amount": "800 Robux",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "roblox_182_2",
        "amount": "1700 Robux",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "roblox_182_3",
        "amount": "4500 Robux",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "roblox_182_4",
        "amount": "10000 Robux",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "fortnite_183": {
    "name": "Fortnite 10",
    "icon": "⚡",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "fortnite_183_0",
        "amount": "1000 V-Bucks",
        "price": 8.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_183_1",
        "amount": "2800 V-Bucks",
        "price": 22.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_183_2",
        "amount": "5000 V-Bucks",
        "price": 36.99,
        "currency": "USD"
      },
      {
        "id": "fortnite_183_3",
        "amount": "13500 V-Bucks",
        "price": 89.99,
        "currency": "USD"
      }
    ]
  },
  "callofdutymobile_184": {
    "name": "Call of Duty Mobile 10",
    "icon": "🔫",
    "color": "#4b5563",
    "packages": [
      {
        "id": "callofdutymobile_184_0",
        "amount": "80 CP",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_184_1",
        "amount": "420 CP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_184_2",
        "amount": "880 CP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_184_3",
        "amount": "2400 CP",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_184_4",
        "amount": "5000 CP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "callofdutymobile_184_5",
        "amount": "10800 CP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "genshinimpact_185": {
    "name": "Genshin Impact 10",
    "icon": "✨",
    "color": "#4ade80",
    "packages": [
      {
        "id": "genshinimpact_185_0",
        "amount": "60 Genesis Crystals",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_185_1",
        "amount": "300 Genesis Crystals",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_185_2",
        "amount": "980 Genesis Crystals",
        "price": 14.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_185_3",
        "amount": "1980 Genesis Crystals",
        "price": 29.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_185_4",
        "amount": "3280 Genesis Crystals",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "genshinimpact_185_5",
        "amount": "6480 Genesis Crystals",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "mobilelegends_186": {
    "name": "Mobile Legends 10",
    "icon": "⚔️",
    "color": "#ec4899",
    "packages": [
      {
        "id": "mobilelegends_186_0",
        "amount": "50 Diamonds",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_186_1",
        "amount": "250 Diamonds",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_186_2",
        "amount": "500 Diamonds",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_186_3",
        "amount": "1000 Diamonds",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_186_4",
        "amount": "2500 Diamonds",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "mobilelegends_186_5",
        "amount": "5000 Diamonds",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "leagueoflegends_187": {
    "name": "League of Legends 10",
    "icon": "🛡️",
    "color": "#10b981",
    "packages": [
      {
        "id": "leagueoflegends_187_0",
        "amount": "575 RP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_187_1",
        "amount": "1275 RP",
        "price": 10.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_187_2",
        "amount": "2525 RP",
        "price": 21.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_187_3",
        "amount": "4025 RP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "leagueoflegends_187_4",
        "amount": "6250 RP",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "valorant_188": {
    "name": "Valorant 10",
    "icon": "🎯",
    "color": "#fa4454",
    "packages": [
      {
        "id": "valorant_188_0",
        "amount": "475 VP",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "valorant_188_1",
        "amount": "1000 VP",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "valorant_188_2",
        "amount": "2050 VP",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "valorant_188_3",
        "amount": "3650 VP",
        "price": 34.99,
        "currency": "USD"
      },
      {
        "id": "valorant_188_4",
        "amount": "5350 VP",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "valorant_188_5",
        "amount": "11000 VP",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashofclans_189": {
    "name": "Clash of Clans 10",
    "icon": "🏰",
    "color": "#854d0e",
    "packages": [
      {
        "id": "clashofclans_189_0",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_189_1",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_189_2",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_189_3",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashofclans_189_4",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "apexlegendsmobile_190": {
    "name": "Apex Legends Mobile 10",
    "icon": "🔺",
    "color": "#ef4444",
    "packages": [
      {
        "id": "apexlegendsmobile_190_0",
        "amount": "1000 Syndicate Gold",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_190_1",
        "amount": "2150 Syndicate Gold",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_190_2",
        "amount": "4350 Syndicate Gold",
        "price": 39.99,
        "currency": "USD"
      },
      {
        "id": "apexlegendsmobile_190_3",
        "amount": "11500 Syndicate Gold",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "minecraft_191": {
    "name": "Minecraft 10",
    "icon": "⛏️",
    "color": "#16a34a",
    "packages": [
      {
        "id": "minecraft_191_0",
        "amount": "320 Minecoins",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_191_1",
        "amount": "1020 Minecoins",
        "price": 5.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_191_2",
        "amount": "1720 Minecoins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_191_3",
        "amount": "3500 Minecoins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "minecraft_191_4",
        "amount": "8800 Minecoins",
        "price": 49.99,
        "currency": "USD"
      }
    ]
  },
  "brawlstars_192": {
    "name": "Brawl Stars 10",
    "icon": "⭐",
    "color": "#facc15",
    "packages": [
      {
        "id": "brawlstars_192_0",
        "amount": "30 Gems",
        "price": 1.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_192_1",
        "amount": "80 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_192_2",
        "amount": "170 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_192_3",
        "amount": "360 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_192_4",
        "amount": "950 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "brawlstars_192_5",
        "amount": "2000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "clashroyale_193": {
    "name": "Clash Royale 10",
    "icon": "👑",
    "color": "#3b82f6",
    "packages": [
      {
        "id": "clashroyale_193_0",
        "amount": "80 Gems",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_193_1",
        "amount": "500 Gems",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_193_2",
        "amount": "1200 Gems",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_193_3",
        "amount": "2500 Gems",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_193_4",
        "amount": "6500 Gems",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "clashroyale_193_5",
        "amount": "14000 Gems",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "eafc24_194": {
    "name": "EA FC 24 10",
    "icon": "⚽",
    "color": "#facc15",
    "packages": [
      {
        "id": "eafc24_194_0",
        "amount": "500 FC Points",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_194_1",
        "amount": "1050 FC Points",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_194_2",
        "amount": "2800 FC Points",
        "price": 24.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_194_3",
        "amount": "5900 FC Points",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "eafc24_194_4",
        "amount": "12000 FC Points",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "tiktok_195": {
    "name": "TikTok 10",
    "icon": "🎵",
    "color": "#000000",
    "packages": [
      {
        "id": "tiktok_195_0",
        "amount": "70 Coins",
        "price": 0.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_195_1",
        "amount": "350 Coins",
        "price": 4.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_195_2",
        "amount": "700 Coins",
        "price": 9.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_195_3",
        "amount": "1400 Coins",
        "price": 19.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_195_4",
        "amount": "3500 Coins",
        "price": 49.99,
        "currency": "USD"
      },
      {
        "id": "tiktok_195_5",
        "amount": "7000 Coins",
        "price": 99.99,
        "currency": "USD"
      }
    ]
  },
  "steamwallet_196": {
    "name": "Steam Wallet 10",
    "icon": "🎮",
    "color": "#171a21",
    "packages": [
      {
        "id": "steamwallet_196_0",
        "amount": "$5 Card",
        "price": 5,
        "currency": "USD"
      },
      {
        "id": "steamwallet_196_1",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "steamwallet_196_2",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "steamwallet_196_3",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "steamwallet_196_4",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "playstationstore_197": {
    "name": "PlayStation Store 10",
    "icon": "🟦",
    "color": "#003087",
    "packages": [
      {
        "id": "playstationstore_197_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "playstationstore_197_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "playstationstore_197_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "playstationstore_197_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "xboxgiftcard_198": {
    "name": "Xbox Gift Card 10",
    "icon": "🟩",
    "color": "#107c10",
    "packages": [
      {
        "id": "xboxgiftcard_198_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_198_1",
        "amount": "$25 Card",
        "price": 25,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_198_2",
        "amount": "$50 Card",
        "price": 50,
        "currency": "USD"
      },
      {
        "id": "xboxgiftcard_198_3",
        "amount": "$100 Card",
        "price": 100,
        "currency": "USD"
      }
    ]
  },
  "nintendoeshop_199": {
    "name": "Nintendo eShop 10",
    "icon": "🟥",
    "color": "#e60012",
    "packages": [
      {
        "id": "nintendoeshop_199_0",
        "amount": "$10 Card",
        "price": 10,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_199_1",
        "amount": "$20 Card",
        "price": 20,
        "currency": "USD"
      },
      {
        "id": "nintendoeshop_199_2",
        "amount": "$50 Card",
        "price": 50,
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
