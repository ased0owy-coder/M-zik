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
  pubg: {
    name: 'PUBG Mobile - شدات',
    icon: '🎮',
    color: '#f5a623',
    packages: [
      { id: 'pubg_60', amount: '60 UC', price: 0.99, currency: 'USD' },
      { id: 'pubg_325', amount: '325 UC', price: 4.99, currency: 'USD' },
      { id: 'pubg_660', amount: '660 UC', price: 9.99, currency: 'USD' },
      { id: 'pubg_1800', amount: '1800 UC', price: 24.99, currency: 'USD' },
      { id: 'pubg_3850', amount: '3850 UC', price: 49.99, currency: 'USD' },
      { id: 'pubg_8100', amount: '8100 UC', price: 99.99, currency: 'USD' }
    ]
  },
  freefire: {
    name: 'Free Fire - جواهر',
    icon: '💎',
    color: '#ff5722',
    packages: [
      { id: 'ff_100', amount: '100 جوهرة', price: 0.99, currency: 'USD' },
      { id: 'ff_310', amount: '310 جوهرة', price: 2.99, currency: 'USD' },
      { id: 'ff_520', amount: '520 جوهرة', price: 4.99, currency: 'USD' },
      { id: 'ff_1060', amount: '1060 جوهرة', price: 9.99, currency: 'USD' },
      { id: 'ff_2180', amount: '2180 جوهرة', price: 19.99, currency: 'USD' },
      { id: 'ff_5600', amount: '5600 جوهرة', price: 49.99, currency: 'USD' }
    ]
  },
  highrise: {
    name: 'Highrise - جولد',
    icon: '🏆',
    color: '#9c27b0',
    packages: [
      { id: 'hr_100', amount: '100 جولد', price: 0.99, currency: 'USD' },
      { id: 'hr_550', amount: '550 جولد', price: 4.99, currency: 'USD' },
      { id: 'hr_1200', amount: '1200 جولد', price: 9.99, currency: 'USD' },
      { id: 'hr_2500', amount: '2500 جولد', price: 19.99, currency: 'USD' },
      { id: 'hr_6500', amount: '6500 جولد', price: 49.99, currency: 'USD' },
      { id: 'hr_14000', amount: '14000 جولد', price: 99.99, currency: 'USD' }
    ]
  },
  roblox: {
    name: 'Roblox - Robux',
    icon: '🟥',
    color: '#ef4444',
    packages: [
      { id: 'rb_400', amount: '400 Robux', price: 4.99, currency: 'USD' },
      { id: 'rb_800', amount: '800 Robux', price: 9.99, currency: 'USD' },
      { id: 'rb_1700', amount: '1700 Robux', price: 19.99, currency: 'USD' },
      { id: 'rb_4500', amount: '4500 Robux', price: 49.99, currency: 'USD' },
      { id: 'rb_10000', amount: '10000 Robux', price: 99.99, currency: 'USD' }
    ]
  },
  fortnite: {
    name: 'Fortnite - V-Bucks',
    icon: '⚡',
    color: '#3b82f6',
    packages: [
      { id: 'fn_1000', amount: '1000 V-Bucks', price: 8.99, currency: 'USD' },
      { id: 'fn_2800', amount: '2800 V-Bucks', price: 22.99, currency: 'USD' },
      { id: 'fn_5000', amount: '5000 V-Bucks', price: 36.99, currency: 'USD' },
      { id: 'fn_13500', amount: '13500 V-Bucks', price: 89.99, currency: 'USD' }
    ]
  },
  league: {
    name: 'LoL - Wild Rift Cores',
    icon: '🛡️',
    color: '#10b981',
    packages: [
      { id: 'lol_500', amount: '500 Cores', price: 4.99, currency: 'USD' },
      { id: 'lol_1050', amount: '1050 Cores', price: 9.99, currency: 'USD' },
      { id: 'lol_2200', amount: '2200 Cores', price: 19.99, currency: 'USD' },
      { id: 'lol_5500', amount: '5500 Cores', price: 49.99, currency: 'USD' }
    ]
  },
  eafc: {
    name: 'EA FC 24 - FC Points',
    icon: '⚽',
    color: '#facc15',
    packages: [
      { id: 'fc_500', amount: '500 FC Points', price: 4.99, currency: 'USD' },
      { id: 'fc_1050', amount: '1050 FC Points', price: 9.99, currency: 'USD' },
      { id: 'fc_2800', amount: '2800 FC Points', price: 24.99, currency: 'USD' },
      { id: 'fc_5900', amount: '5900 FC Points', price: 49.99, currency: 'USD' },
      { id: 'fc_12000', amount: '12000 FC Points', price: 99.99, currency: 'USD' }
    ]
  },
  codm: {
    name: 'COD Mobile - CP',
    icon: '🔫',
    color: '#4b5563',
    packages: [
      { id: 'cod_80', amount: '80 CP', price: 0.99, currency: 'USD' },
      { id: 'cod_420', amount: '420 CP', price: 4.99, currency: 'USD' },
      { id: 'cod_880', amount: '880 CP', price: 9.99, currency: 'USD' },
      { id: 'cod_2400', amount: '2400 CP', price: 24.99, currency: 'USD' },
      { id: 'cod_5000', amount: '5000 CP', price: 49.99, currency: 'USD' },
      { id: 'cod_10800', amount: '10800 CP', price: 99.99, currency: 'USD' }
    ]
  },
  mobilelegends: {
    name: 'Mobile Legends - Diamonds',
    icon: '⚔️',
    color: '#ec4899',
    packages: [
      { id: 'ml_50', amount: '50 Diamonds', price: 0.99, currency: 'USD' },
      { id: 'ml_250', amount: '250 Diamonds', price: 4.99, currency: 'USD' },
      { id: 'ml_500', amount: '500 Diamonds', price: 9.99, currency: 'USD' },
      { id: 'ml_1000', amount: '1000 Diamonds', price: 19.99, currency: 'USD' },
      { id: 'ml_2500', amount: '2500 Diamonds', price: 49.99, currency: 'USD' },
      { id: 'ml_5000', amount: '5000 Diamonds', price: 99.99, currency: 'USD' }
    ]
  },
  tiktok: {
    name: 'TikTok - Coins',
    icon: '🎵',
    color: '#000000',
    packages: [
      { id: 'tk_70', amount: '70 Coins', price: 0.99, currency: 'USD' },
      { id: 'tk_350', amount: '350 Coins', price: 4.99, currency: 'USD' },
      { id: 'tk_700', amount: '700 Coins', price: 9.99, currency: 'USD' },
      { id: 'tk_1400', amount: '1400 Coins', price: 19.99, currency: 'USD' },
      { id: 'tk_3500', amount: '3500 Coins', price: 49.99, currency: 'USD' },
      { id: 'tk_7000', amount: '7000 Coins', price: 99.99, currency: 'USD' }
    ]
  },
  valorant: {
    name: 'Valorant - Points',
    icon: '🎯',
    color: '#fa4454',
    packages: [
      { id: 'val_475', amount: '475 VP', price: 4.99, currency: 'USD' },
      { id: 'val_1000', amount: '1000 VP', price: 9.99, currency: 'USD' },
      { id: 'val_2050', amount: '2050 VP', price: 19.99, currency: 'USD' },
      { id: 'val_5350', amount: '5350 VP', price: 49.99, currency: 'USD' },
      { id: 'val_11000', amount: '11000 VP', price: 99.99, currency: 'USD' }
    ]
  },
  clash: {
    name: 'Clash of Clans - Gems',
    icon: '🏰',
    color: '#854d0e',
    packages: [
      { id: 'coc_500', amount: '500 Gems', price: 4.99, currency: 'USD' },
      { id: 'coc_1200', amount: '1200 Gems', price: 9.99, currency: 'USD' },
      { id: 'coc_2500', amount: '2500 Gems', price: 19.99, currency: 'USD' },
      { id: 'coc_6500', amount: '6500 Gems', price: 49.99, currency: 'USD' },
      { id: 'coc_14000', amount: '14000 Gems', price: 99.99, currency: 'USD' }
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
