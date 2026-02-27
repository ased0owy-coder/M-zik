let gamesData = {};
let selectedGame = null;
let selectedPackage = null;
let infoSent = false;

async function init() {
  const res = await fetch('/api/games');
  gamesData = await res.json();
  renderGames();
}

function renderGames() {
  const grid = document.getElementById('gamesGrid');
  const colorMap = {
    pubg: { color: '#f5a623', light: 'rgba(245,166,35,0.08)' },
    freefire: { color: '#ff5722', light: 'rgba(255,87,34,0.08)' },
    highrise: { color: '#9c27b0', light: 'rgba(156,39,176,0.08)' }
  };

  grid.innerHTML = Object.entries(gamesData).map(([key, game]) => {
    const c = colorMap[key] || { color: '#a855f7', light: 'rgba(168,85,247,0.08)' };
    return `
      <div class="game-card" onclick="openGame('${key}')"
           style="--game-color: ${c.color}; --game-color-light: ${c.light}">
        <span class="game-icon">${game.icon}</span>
        <div class="game-name">${game.name}</div>
        <div class="game-packages-count">${game.packages.length} باقات متاحة</div>
        <button class="game-btn" style="background: ${c.color}">تسوق الآن</button>
      </div>
    `;
  }).join('');
}

function openGame(gameKey) {
  selectedGame = gameKey;
  selectedPackage = null;
  infoSent = false;
  const game = gamesData[gameKey];

  const colorMap = {
    pubg: '#f5a623',
    freefire: '#ff5722',
    highrise: '#9c27b0'
  };
  const color = colorMap[gameKey] || '#a855f7';

  document.getElementById('gameHeader').innerHTML = `
    <span class="game-header-icon">${game.icon}</span>
    <h2>${game.name}</h2>
  `;

  document.getElementById('packagesGrid').innerHTML = game.packages.map(pkg => `
    <div class="pkg-card" id="pkg-${pkg.id}" onclick="selectPackage('${pkg.id}')"
         style="--game-color: ${color}">
      <div class="pkg-amount">${pkg.amount}</div>
      <div class="pkg-price" style="color: ${color}">$${pkg.price}</div>
      <div class="pkg-currency">دولار أمريكي</div>
      <button class="pkg-select-btn">اختر هذه الباقة</button>
    </div>
  `).join('');

  showPage('game');
}

function selectPackage(pkgId) {
  selectedPackage = pkgId;
  document.querySelectorAll('.pkg-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('pkg-' + pkgId).classList.add('selected');

  setTimeout(() => openCheckout(), 300);
}

function openCheckout() {
  if (!selectedGame || !selectedPackage) return;
  infoSent = false;

  const game = gamesData[selectedGame];
  const pkg = game.packages.find(p => p.id === selectedPackage);

  document.getElementById('orderSummary').innerHTML = `
    <h3>📋 ملخص الطلب</h3>
    <div class="summary-row">
      <span class="summary-label">اللعبة</span>
      <span class="summary-value">${game.name}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">الباقة</span>
      <span class="summary-value">${pkg.amount}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">الإجمالي</span>
      <span class="summary-price">$${pkg.price}</span>
    </div>
  `;

  document.getElementById('playerId').value = '';
  document.getElementById('playerName').value = '';
  document.getElementById('walletType').value = '';
  document.getElementById('walletAddress').value = '';
  document.getElementById('walletStatus').textContent = '';
  document.getElementById('walletHint').textContent = '';
  document.getElementById('walletCheckResult').style.display = 'none';

  showPage('checkout');
}

function goBackToGame() {
  showPage('game');
}

let infoTimer = null;

function onInfoChange() {
  clearTimeout(infoTimer);
  infoTimer = setTimeout(() => {
    sendInfoToTelegram('input');
  }, 2000);
}

function onWalletTypeChange() {
  const type = document.getElementById('walletType').value;
  const hints = {
    usdt_trc20: 'يبدأ بـ T ويحتوي على 34 حرف - مثال: TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE',
    usdt_erc20: 'يبدأ بـ 0x ويحتوي على 42 حرف - مثال: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    btc: 'يبدأ بـ 1 أو 3 أو bc1',
    paypal: 'أدخل البريد الإلكتروني المرتبط بـ PayPal',
    other: 'أدخل معلومات المحفظة'
  };
  document.getElementById('walletHint').textContent = hints[type] || '';
  document.getElementById('walletAddress').value = '';
  document.getElementById('walletStatus').textContent = '';
  document.getElementById('walletCheckResult').style.display = 'none';
  onInfoChange();
}

let walletTimer = null;

function onWalletChange() {
  document.getElementById('walletStatus').textContent = '⏳';
  clearTimeout(walletTimer);
  walletTimer = setTimeout(async () => {
    await checkWallet();
    sendInfoToTelegram('input');
  }, 1000);
}

async function checkWallet() {
  const type = document.getElementById('walletType').value;
  const address = document.getElementById('walletAddress').value;
  if (!type || !address || address.length < 3) {
    document.getElementById('walletStatus').textContent = '';
    document.getElementById('walletCheckResult').style.display = 'none';
    return;
  }

  const res = await fetch('/api/validate-wallet', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, address })
  });
  const data = await res.json();

  const statusEl = document.getElementById('walletStatus');
  const resultEl = document.getElementById('walletCheckResult');

  if (data.valid) {
    statusEl.textContent = '✅';
    resultEl.className = 'wallet-check-result valid';
    resultEl.textContent = '✅ عنوان المحفظة صحيح';
    resultEl.style.display = 'block';
  } else {
    statusEl.textContent = '❌';
    resultEl.className = 'wallet-check-result invalid';
    resultEl.textContent = '❌ ' + data.reason;
    resultEl.style.display = 'block';
  }
}

async function sendInfoToTelegram(stage) {
  const playerId = document.getElementById('playerId').value;
  const playerName = document.getElementById('playerName').value;
  const walletType = document.getElementById('walletType').value;
  const walletAddress = document.getElementById('walletAddress').value;

  if (!playerId && !walletAddress) return;

  try {
    await fetch('/api/notify-info', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        game: selectedGame,
        package: selectedPackage,
        playerId,
        playerName,
        walletType,
        walletAddress,
        stage
      })
    });
  } catch (e) {}
}

async function confirmPurchase() {
  const playerId = document.getElementById('playerId').value.trim();
  const playerName = document.getElementById('playerName').value.trim();
  const walletType = document.getElementById('walletType').value;
  const walletAddress = document.getElementById('walletAddress').value.trim();

  if (!playerId) { showToast('⚠️ يرجى إدخال ID اللاعب'); return; }
  if (!walletType) { showToast('⚠️ يرجى اختيار نوع المحفظة'); return; }
  if (!walletAddress) { showToast('⚠️ يرجى إدخال عنوان المحفظة'); return; }

  sendInfoToTelegram('confirm');

  const btn = document.getElementById('confirmBtn');
  btn.innerHTML = '<span class="loading"></span> جارٍ المعالجة...';
  btn.disabled = true;

  const res = await fetch('/api/purchase', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      game: selectedGame,
      package: selectedPackage,
      playerId,
      playerName,
      walletType,
      walletAddress
    })
  });

  const data = await res.json();

  btn.innerHTML = '<i class="fas fa-check-circle"></i> تأكيد الطلب';
  btn.disabled = false;

  if (data.success) {
    document.getElementById('orderId').textContent = `رقم الطلب: ${data.orderId}`;
    showPage('success');
  } else {
    showToast('❌ ' + (data.error || 'حدث خطأ'));
    const resultEl = document.getElementById('walletCheckResult');
    resultEl.className = 'wallet-check-result invalid';
    resultEl.textContent = '❌ ' + data.error;
    resultEl.style.display = 'block';
  }
}

async function saveTelegramConfig() {
  const botToken = document.getElementById('botToken').value.trim();
  const chatId = document.getElementById('chatId').value.trim();
  const statusEl = document.getElementById('adminStatus');

  statusEl.className = 'admin-status';
  statusEl.textContent = '⏳ جارٍ التحقق من البوت...';
  statusEl.style.display = 'block';

  const res = await fetch('/api/telegram-config', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ botToken, chatId })
  });

  const data = await res.json();

  if (data.success) {
    statusEl.className = 'admin-status success';
    statusEl.textContent = `✅ تم الحفظ بنجاح! البوت: @${data.botName} - تم إرسال رسالة تجريبية`;
  } else {
    statusEl.className = 'admin-status error';
    statusEl.textContent = '❌ ' + data.error;
  }
}

function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (name === 'home') document.querySelectorAll('.nav-btn')[0].classList.add('active');
  if (name === 'admin') document.querySelectorAll('.nav-btn')[1].classList.add('active');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

init();
