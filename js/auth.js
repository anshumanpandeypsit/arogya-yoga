// ===== AUTH & DASHBOARD JS =====

// Tab switching
document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.target);
    if (target) target.classList.add('active');
  });
});

// Password toggle
document.querySelectorAll('.password-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    if (!input) return;
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    btn.className = `fas ${isPass ? 'fa-eye-slash' : 'fa-eye'} password-toggle`;
  });
});

// Password strength
const passwordInput = document.getElementById('regPassword');
if (passwordInput) {
  passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    let s = 0;
    if (val.length >= 8) s++;
    if (/[A-Z]/.test(val)) s++;
    if (/[0-9]/.test(val)) s++;
    if (/[^A-Za-z0-9]/.test(val)) s++;
    const lvls = [
      { w: '25%', c: '#ef4444', l: 'Weak' },
      { w: '50%', c: '#f59e0b', l: 'Fair' },
      { w: '75%', c: '#3b82f6', l: 'Good' },
      { w: '100%', c: '#22c55e', l: 'Strong' },
    ];
    const lv = lvls[Math.max(0, s - 1)];
    const fill = document.getElementById('strengthFill');
    const txt = document.getElementById('strengthText');
    if (fill) { fill.style.width = lv.w; fill.style.background = lv.c; }
    if (txt) { txt.textContent = `Strength: ${lv.l}`; txt.style.color = lv.c; }
  });
}

// Login form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const users = JSON.parse(localStorage.getItem('arogya-users') || '[]');
    const user = users.find(u => u.email === email && u.password === btoa(password));
    if (user) {
      localStorage.setItem('arogya-user', JSON.stringify({ name: user.name, email: user.email }));
      showToast('Welcome back! 🙏', 'success');
      setTimeout(() => window.location.href = 'dashboard.html', 1000);
    } else {
      showToast('Invalid credentials. Please try again.', 'error');
    }
  });
}

// Register form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    if (password !== confirm) { showToast('Passwords do not match.', 'error'); return; }
    const users = JSON.parse(localStorage.getItem('arogya-users') || '[]');
    if (users.find(u => u.email === email)) { showToast('Email already registered.', 'warning'); return; }
    users.push({ name, email, password: btoa(password) });
    localStorage.setItem('arogya-users', JSON.stringify(users));
    localStorage.setItem('arogya-user', JSON.stringify({ name, email }));
    showToast(`Welcome, ${name.split(' ')[0]}! 🌿`, 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1000);
  });
}

// Dashboard init
(function initDashboard() {
  if (!document.querySelector('.dashboard-layout')) return;
  const user = JSON.parse(localStorage.getItem('arogya-user') || 'null');
  if (!user) { window.location.href = 'login.html'; return; }

  const greetEl = document.getElementById('dashGreeting');
  if (greetEl) {
    const h = new Date().getHours();
    const g = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';
    greetEl.textContent = `${g}, ${user.name.split(' ')[0]}! 🙏`;
  }

  const dateEl = document.getElementById('dashDate');
  if (dateEl) dateEl.textContent = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const bmiHistory = JSON.parse(localStorage.getItem('arogya-bmi-history') || '[]');
  const water = parseInt(localStorage.getItem('arogya-water-' + new Date().toDateString()) || '0');
  const steps = parseInt(localStorage.getItem('arogya-steps') || '0');
  const favs = JSON.parse(localStorage.getItem('arogya-favorites') || '[]');

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('statBmi', bmiHistory.length ? bmiHistory[bmiHistory.length - 1].bmi : '--');
  set('statWater', `${water}/8`);
  set('statSteps', steps.toLocaleString());
  set('statFavs', favs.length);

  // Streak calendar
  const cal = document.getElementById('streakCalendar');
  if (cal) {
    const streak = JSON.parse(localStorage.getItem('arogya-streak') || '{}');
    const today = new Date();
    let html = '';
    for (let i = 34; i >= 0; i--) {
      const d = new Date(today); d.setDate(today.getDate() - i);
      const key = d.toDateString();
      const cls = i === 0 ? 'today' : (streak[key] === 'done' ? 'done' : streak[key] === 'partial' ? 'partial' : 'empty');
      html += `<div class="streak-day ${cls}" title="${key}">${d.getDate()}</div>`;
    }
    cal.innerHTML = html;
  }

  // Saved poses
  const savedGrid = document.getElementById('savedPosesGrid');
  if (savedGrid && favs.length) {
    savedGrid.innerHTML = favs.slice(0, 6).map(p =>
      `<div class="saved-pose-item"><span class="saved-pose-emoji">${p.emoji}</span><div class="saved-pose-info"><h4>${p.name}</h4><span>${p.duration}</span></div></div>`
    ).join('');
  } else if (savedGrid) {
    savedGrid.innerHTML = '<p style="color:var(--text-muted);font-size:0.875rem;grid-column:1/-1;">No saved poses yet!</p>';
  }

  // Daily challenge
  const challenges = ['🌅 12 rounds of Surya Namaskar', '🧘 Hold Tree Pose 1 min each side', '💨 Kapalbhati 10 minutes', '🌊 15-min Yin Yoga session', '🦢 Warrior II 30s each side', '🌙 Shavasana 20 minutes', '🔥 Power Yoga 30 minutes'];
  set('dailyChallenge', challenges[new Date().getDay() % challenges.length]);

  document.getElementById('markYogaDone')?.addEventListener('click', () => {
    const streak = JSON.parse(localStorage.getItem('arogya-streak') || '{}');
    streak[new Date().toDateString()] = 'done';
    localStorage.setItem('arogya-streak', JSON.stringify(streak));
    showToast('✅ Yoga session complete!', 'success');
    initDashboard();
  });

  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem('arogya-user');
    showToast('Logged out. Namaste! 🙏', 'info');
    setTimeout(() => window.location.href = 'index.html', 1000);
  });
})();
