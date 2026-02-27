let gamesData = {};
let selectedGame = null;
let selectedPackage = null;
let infoSent = false;

async function init() {
    const res = await fetch('/api/games');
    gamesData = await res.json();
    renderGames(); updateAuthUI();
    initLiveCounter();
    initLiveFeed();
  }

  function initLiveCounter() {
    let count = 60000;
    const el = document.getElementById('userCount');
    if (!el) return;
    setInterval(() => {
      const change = Math.floor(Math.random() * 21) - 10;
      count += change;
      el.textContent = count.toLocaleString();
    }, 3000);
  }

  function initLiveFeed() {
    const feeds = [
      "✅ فلان (من السعودية) اشترى للتو 5000 شدة ببجي.",
      "✅ مستخدم جديد من مصر قام بشحن 2000 جولد Highrise.",
      "🔥 تم معالجة 12 طلب في آخر ساعة!",
      "✅ تم شحن 10000 روبوكس بنجاح لمستخدم من الإمارات.",
      "🔥 باقة الأساطير في فري فاير عليها طلب عالي الآن!"
    ];
    
    const container = document.createElement('div');
    container.id = 'liveFeed';
    container.className = 'live-feed-toast';
    document.body.appendChild(container);

    setInterval(() => {
      const msg = feeds[Math.floor(Math.random() * feeds.length)];
      container.innerHTML = `<i class="fas fa-check-circle live-feed-icon"></i> <span>${msg}</span>`;
      container.classList.add('show');
      setTimeout(() => container.classList.remove('show'), 5000);
    }, 15000);
  }

function renderGames(data = gamesData) {
  const grid = document.getElementById('gamesGrid');
  
  if (Object.keys(data).length === 0) {
    grid.innerHTML = '<div class="no-results">لم يتم العثور على نتائج</div>';
    return;
  }

  grid.innerHTML = Object.entries(data).map(([key, game]) => {
    const color = game.color || '#a855f7';
    const lightColor = color + '14'; 
    const isUrl = game.icon.startsWith('http');
    const iconHtml = isUrl ? `<img src="${game.icon}" class="game-icon-img" alt="${game.name}">` : `<span class="game-icon">${game.icon}</span>`;
    
    return `
      <div class="game-card" onclick="openGame('${key}')"
           style="--game-color: ${color}; --game-color-light: ${lightColor}">
        ${iconHtml}
        <div class="game-name">${game.name}</div>
        <div class="game-packages-count">${game.packages.length} باقات متاحة</div>
        <button class="game-btn" style="background: ${color}">تسوق الآن</button>
      </div>
    `;
  }).join('');
}

function filterGames() {
  const term = document.getElementById('gameSearch').value.toLowerCase();
  const filtered = {};
  Object.entries(gamesData).forEach(([key, game]) => {
    if (game.name.toLowerCase().includes(term)) {
      filtered[key] = game;
    }
  });
  renderGames(filtered);
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('active');
  document.getElementById('overlay').classList.toggle('active');
}

function socialLogin(provider) {
  const email = prompt(`أدخل بريدك الإلكتروني للتسجيل عبر ${provider}:`); if (email) { localStorage.setItem("user", JSON.stringify({ email, provider })); updateAuthUI(); showToast(`تم تسجيل الدخول بنجاح عبر ${provider}`); }
}

function showEmailAuth() {
  const email = prompt('أدخل البريد الإلكتروني:'); const password = prompt('أدخل كلمة المرور:'); if (email && password) { localStorage.setItem('user', JSON.stringify({ email, provider: 'Email' })); updateAuthUI(); showToast('تم تسجيل الدخول بنجاح'); }
}

function showRegister() {
  const email = prompt('أدخل البريد الإلكتروني الجديد:'); const password = prompt('أدخل كلمة المرور:'); if (email && password) { localStorage.setItem('user', JSON.stringify({ email, provider: 'Email' })); updateAuthUI(); showToast('تم إنشاء الحساب وتسجيل الدخول'); }
}

function toggleTheme() {
  document.body.classList.toggle('dark-theme');
  showToast('تم تغيير الوضع');
}

function openGame(gameKey) {
  selectedGame = gameKey;
  selectedPackage = null;
  infoSent = false;
  const game = gamesData[gameKey];
  const color = game.color || '#a855f7';

  const isUrl = game.icon.startsWith('http');
  const iconHtml = isUrl ? `<img src="${game.icon}" class="game-header-icon-img" alt="${game.name}">` : `<span class="game-header-icon">${game.icon}</span>`;

  document.getElementById('gameHeader').innerHTML = `
    ${iconHtml}
    <h2>${game.name}</h2>
  `;

  document.getElementById('packagesGrid').innerHTML = game.packages.map(pkg => `
    <div class="pkg-card" id="pkg-${pkg.id}" onclick="selectPackage('${pkg.id}')"
         style="--game-color: ${color}">
      <div class="pkg-amount">${pkg.amount}</div>
      <div class="pkg-price" style="color: ${color}">$${pkg.price}</div>
      <div class="pkg-currency">دولار أمريكي</div>
      ${pkg.description ? `<div class="pkg-description">${pkg.description}</div>` : ''}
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
        <span class="summary-price">${pkg.price}</span>
      </div>
      <div class="vip-badges">
        <span class="vip-badge vip-bronze">مستوى برونزي</span>
        <span class="vip-badge vip-gold">مستوى ذهبي (خصم 5%)</span>
      </div>
    `;

    const isIdGame = selectedGame.includes('pubg') || selectedGame.includes('freefire');
    const playerIdLabel = isIdGame ? 'رقم الـ ID الخاص بك' : 'اسم المستخدم (Username)';
    const playerIdPlaceholder = isIdGame ? 'يرجى إدخال رقم الـ ID بدقة' : 'أدخل اسم المستخدم';
    const playerNote = isIdGame 
      ? '<span class="id-note">تأكد من اسم اللاعب الظاهر؛ نحن غير مسؤولين عن الشحن لـ ID خاطئ.</span>'
      : '<span class="account-note">يرجى تزويدنا بطريقة تسجيل الدخول (Google/Email) وتغيير كلمة السر لمؤقتة.</span>';

    const playerIdInput = document.getElementById('playerId');
    if (playerIdInput) {
      const parent = playerIdInput.parentElement;
      parent.innerHTML = `
        <label>${playerIdLabel} <span class="required">*</span></label>
        <input type="text" id="playerId" placeholder="${playerIdPlaceholder}" oninput="onInfoChange()" />
        ${playerNote}
      `;
    }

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
  // Removed automatic sending to telegram bot before confirmation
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
}

function onWalletChange() {
  document.getElementById('walletStatus').textContent = '⏳';
  clearTimeout(walletTimer);
  walletTimer = setTimeout(async () => {
    await checkWallet();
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

function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (name === 'home') document.querySelectorAll('.nav-btn')[0].classList.add('active');
  if (name === 'help') document.querySelectorAll('.nav-btn')[1].classList.add('active');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

init();

function updateAuthUI() {
  const user = JSON.parse(localStorage.getItem('user'));
  const authSection = document.querySelector('.auth-section');
  if (user && authSection) {
    authSection.innerHTML = `
      <h4>أهلاً بك</h4>
      <p style='margin-bottom:15px; font-size:14px; color:rgba(255,255,255,0.5)'>${user.email}</p>
      <button class='auth-btn' onclick='logout()' style='background:#ef4444; color:white'>تسجيل الخروج</button>
    `;
  }
}

function logout() {
  localStorage.removeItem('user');
  location.reload();
}


function updateAuthUI() {
  const user = JSON.parse(localStorage.getItem('user'));
  const authSection = document.querySelector('.auth-section');
  if (user && authSection) {
    authSection.innerHTML = `
      <h4>أهلاً بك</h4>
      <p style='margin-bottom:15px; font-size:14px; color:rgba(255,255,255,0.5)'>${user.email}</p>
      <button class='auth-btn' onclick='logout()' style='background:#ef4444; color:white'>تسجيل الخروج</button>
    `;
  }
}

function logout() {
  localStorage.removeItem('user');
  location.reload();
}

