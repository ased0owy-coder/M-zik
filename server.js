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
  botToken: process.env.TELEGRAM_BOT_TOKEN || '',
  chatId: process.env.TELEGRAM_CHAT_ID || ''
};

const games = {
  pubg: {
    name: 'PUBG Mobile - شدات',
    icon: '🎮',
    color: '#f5a623',
    packages: [
      { id: 'pubg_60', amount: '60 UC', price: 3.5, currency: 'USD' },
      { id: 'pubg_325', amount: '325 UC', price: 10, currency: 'USD' },
      { id: 'pubg_660', amount: '660 UC', price: 20, currency: 'USD' },
      { id: 'pubg_1800', amount: '1800 UC', price: 50, currency: 'USD' },
      { id: 'pubg_3850', amount: '3850 UC', price: 100, currency: 'USD' },
      { id: 'pubg_8100', amount: '8100 UC', price: 200, currency: 'USD' }
    ]
  },
  freefire: {
    name: 'Free Fire - جواهر',
    icon: '💎',
    color: '#ff5722',
    packages: [
      { id: 'ff_100', amount: '100 جوهرة', price: 1.99, currency: 'USD' },
      { id: 'ff_310', amount: '310 جوهرة', price: 4.99, currency: 'USD' },
      { id: 'ff_520', amount: '520 جوهرة', price: 7.99, currency: 'USD' },
      { id: 'ff_1060', amount: '1060 جوهرة', price: 14.99, currency: 'USD' },
      { id: 'ff_2180', amount: '2180 جوهرة', price: 29.99, currency: 'USD' },
      { id: 'ff_5600', amount: '5600 جوهرة', price: 74.99, currency: 'USD' }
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

app.get('/api/telegram-config', (req, res) => {
  res.json({
    configured: !!(telegramConfig.botToken && telegramConfig.chatId),
    chatId: telegramConfig.chatId ? telegramConfig.chatId.replace(/./g, '*').slice(0, -4) + telegramConfig.chatId.slice(-4) : ''
  });
});

app.post('/api/telegram-config', async (req, res) => {
  const { botToken, chatId } = req.body;
  if (!botToken || !chatId) {
    return res.json({ success: false, error: 'يرجى إدخال التوكن والـ ID' });
  }
  try {
    const testUrl = `https://api.telegram.org/bot${botToken}/getMe`;
    const response = await axios.get(testUrl);
    if (response.data.ok) {
      telegramConfig.botToken = botToken;
      telegramConfig.chatId = chatId;
      const testMsg = `✅ تم ربط البوت بنجاح!\n🤖 البوت: @${response.data.result.username}\n🏪 متجر الخدمات الرقمية جاهز لاستقبال الطلبات`;
      await sendTelegramMessage(testMsg);
      res.json({ success: true, botName: response.data.result.username });
    } else {
      res.json({ success: false, error: 'التوكن غير صحيح' });
    }
  } catch (err) {
    res.json({ success: false, error: 'فشل الاتصال. تأكد من صحة التوكن' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
