/* ===== AROGYA YOGA — GLOBAL JAVASCRIPT ===== */

// ===== NAVBAR =====
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    });
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) link.classList.add('active');
  });
})();

// ===== DARK MODE =====
(function initDarkMode() {
  const toggle = document.getElementById('themeToggle');
  const mobileToggle = document.getElementById('mobileThemeToggle');
  const saved = localStorage.getItem('arogya-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateToggleIcon(saved);

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('arogya-theme', next);
    updateToggleIcon(next);
  }

  function updateToggleIcon(theme) {
    const icon = theme === 'dark' ? 'fa-sun' : 'fa-moon';
    [toggle, mobileToggle].forEach(el => {
      if (el) {
        el.querySelector('i').className = `fas ${icon}`;
      }
    });
  }

  if (toggle) toggle.addEventListener('click', toggleTheme);
  if (mobileToggle) mobileToggle.addEventListener('click', toggleTheme);
})();

// ===== REVEAL ON SCROLL =====
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
})();

// ===== TOAST =====
window.showToast = function(message, type = 'success', duration = 3500) {
  const container = document.querySelector('.toast-container') || createToastContainer();
  const toast = document.createElement('div');
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
  const colors = { success: '#22c55e', error: '#ef4444', warning: '#f59e0b', info: var_accent };
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}" style="color:${colors[type]}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, duration);
};

const var_accent = '#52b788';

function createToastContainer() {
  const c = document.createElement('div');
  c.className = 'toast-container';
  document.body.appendChild(c);
  return c;
}

// ===== MODAL HELPERS =====
window.openModal = function(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
};

window.closeModal = function(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
  if (e.target.classList.contains('modal-close') || e.target.closest('.modal-close')) {
    const overlay = e.target.closest('.modal-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
});

// Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => {
      m.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
});

// ===== AI CHATBOT =====
(function initChatbot() {
  const bubble = document.getElementById('chatbotBubble');
  const window_ = document.getElementById('chatbotWindow');
  const input = document.getElementById('chatbotInput');
  const sendBtn = document.getElementById('chatbotSend');
  const messages = document.getElementById('chatbotMessages');
  if (!bubble || !window_) return;

  bubble.addEventListener('click', () => {
    window_.classList.toggle('open');
  });

  const KB = [
    { q: ['stress', 'anxiety', 'tension'], a: '🧘 For stress relief, try **Balasana** (Child Pose) for 5 minutes and **Shavasana** for deep relaxation. Deep breathing exercises (4-7-8 method) also work wonders!' },
    { q: ['diabetes', 'blood sugar'], a: '🌿 Yoga helps manage diabetes! Try **Vajrasana** after meals, **Surya Namaskar** daily, and **Mandukasana** (Frog Pose). Always consult your doctor alongside yoga practice.' },
    { q: ['back pain', 'spine'], a: '🏃 For back pain: **Marjaryasana** (Cat-Cow), **Bhujangasana** (Cobra), and **Balasana** (Child Pose) are excellent. Avoid poses that strain the lower back.' },
    { q: ['sleep', 'insomnia'], a: '😴 Improve sleep with **Viparita Karani** (Legs Up Wall) before bed, **Shavasana**, and **4-7-8 breathing**. Avoid screens 1 hour before sleep!' },
    { q: ['weight', 'obesity', 'fat'], a: '💪 For weight management: **Surya Namaskar** burns ~13.9 cal/round. Combined with **Navasana** (Boat Pose) and **Virabhadrasana** (Warrior), expect great results in 4-6 weeks!' },
    { q: ['blood pressure', 'hypertension', 'bp'], a: '❤️ For blood pressure: **Shavasana**, **Sukhasana** (Easy Pose) with pranayama, and **Paschimottanasana**. Avoid inverted poses if BP is very high.' },
    { q: ['bmi'], a: '📊 A healthy BMI is 18.5–24.9. Go to our **BMI Calculator** page to calculate yours and get personalized yoga recommendations!' },
    { q: ['beginner', 'start', 'new'], a: '🌱 Welcome! For beginners: Start with **Tadasana** (Mountain), **Balasana** (Child Pose), and **Shavasana**. Practice 15-20 minutes daily. Check our Poses page for guided instructions!' },
    { q: ['meditation', 'calm', 'mind'], a: '🧠 Meditation reduces cortisol by 20%! Try **Anulom-Vilom** (Alternate Nostril Breathing) for 10 minutes. Visit our Meditation page for guided sessions!' },
    { q: ['pcos', 'thyroid'], a: '🩺 Yoga for hormonal balance: **Setu Bandhasana** (Bridge), **Bhujangasana** (Cobra), and **Viparita Karani**. These stimulate the thyroid and regulate hormones. Consistency is key!' },
  ];

  function getBotReply(msg) {
    const lower = msg.toLowerCase();
    for (const entry of KB) {
      if (entry.q.some(kw => lower.includes(kw))) {
        return entry.a;
      }
    }
    const fallbacks = [
      '🌿 I can help with yoga pose recommendations, disease-specific yoga, BMI info, and wellness tips. What would you like to know?',
      '🧘 Try asking about specific health conditions like "yoga for back pain" or "help with stress". I\'m here to guide you!',
      '💚 Explore our Diseases page for targeted yoga recommendations, or visit the Poses section to learn specific asanas!',
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

  function addMessage(text, role) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${role}`;
    msg.textContent = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    input.value = '';
    setTimeout(() => {
      const reply = getBotReply(text);
      addMessage(reply, 'bot');
    }, 600);
  }

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

  // Initial greeting
  setTimeout(() => {
    addMessage('Namaste! 🙏 I\'m Arogya AI — your personal yoga & wellness assistant. Ask me about yoga poses, health conditions, BMI, or meditation tips!', 'bot');
  }, 500);
})();

// ===== VOICE GUIDE =====
window.speakText = function(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.85;
  utterance.pitch = 1;
  utterance.volume = 0.9;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.lang === 'en-IN') || voices.find(v => v.lang.startsWith('en')) || voices[0];
  if (preferred) utterance.voice = preferred;
  window.speechSynthesis.speak(utterance);
  showToast('🔊 Voice guide active', 'info', 2000);
};

(function initVoiceBtn() {
  const btn = document.getElementById('voiceBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        showToast('Voice stopped', 'info', 1500);
      } else {
        speakText('Welcome to Arogya Yoga. Your health and wellness companion. Let us begin your journey to better health with yoga.');
      }
    });
  }
})();

// ===== AUTH GUARD =====
window.checkAuth = function(redirectIfNot = true) {
  const user = JSON.parse(localStorage.getItem('arogya-user') || 'null');
  if (!user && redirectIfNot) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
};

window.getCurrentUser = function() {
  return JSON.parse(localStorage.getItem('arogya-user') || 'null');
};

// Update nav based on auth
(function updateNavAuth() {
  const user = getCurrentUser();
  const loginBtn = document.querySelector('.nav-btn-login');
  if (loginBtn && user) {
    loginBtn.textContent = user.name.split(' ')[0];
    loginBtn.href = 'dashboard.html';
    loginBtn.innerHTML = `<i class="fas fa-user-circle"></i> ${user.name.split(' ')[0]}`;
  }
})();
