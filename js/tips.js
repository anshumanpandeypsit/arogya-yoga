// ===== TIPS PAGE JS =====

const allTips = [
  { cat: 'Hydration 💧', title: 'Start with warm lemon water', text: 'Drinking warm lemon water first thing in the morning boosts metabolism and aids digestion.' },
  { cat: 'Sleep 😴', title: 'Maintain a consistent sleep schedule', text: 'Going to bed and waking up at the same time each day regulates your circadian rhythm.' },
  { cat: 'Nutrition 🥗', title: 'Eat mindfully and slowly', text: 'Chewing food 20-30 times and eating without distractions improves digestion and satiety.' },
  { cat: 'Exercise 🏃', title: 'Walk 10,000 steps daily', text: 'Regular walking reduces the risk of heart disease, improves mood, and burns calories.' },
  { cat: 'Mental Health 🧠', title: 'Practice gratitude journaling', text: 'Writing 3 things you\'re grateful for each day reduces stress and improves overall wellbeing.' },
  { cat: 'Yoga 🧘', title: 'Practice Pranayama daily', text: 'Just 10 minutes of alternate nostril breathing (Anulom-Vilom) calms the nervous system.' },
  { cat: 'Nutrition 🥗', title: 'Include seasonal fruits daily', text: 'Seasonal fruits are nutrient-dense and support immunity. Eat the rainbow for maximum benefits.' },
  { cat: 'Sleep 😴', title: 'Avoid screens before bedtime', text: 'Blue light from screens suppresses melatonin. Stop screen use 1 hour before sleep.' },
  { cat: 'Hydration 💧', title: 'Drink water before every meal', text: 'Drinking 500ml of water 30 minutes before meals aids digestion and can reduce calorie intake.' },
  { cat: 'Exercise 🏃', title: 'Stretch for 5 minutes after waking', text: 'Morning stretches improve blood circulation and reduce morning stiffness throughout the day.' },
  { cat: 'Mental Health 🧠', title: 'Take nature breaks during work', text: 'Spending 20 minutes in nature reduces cortisol (stress hormone) levels significantly.' },
  { cat: 'Yoga 🧘', title: 'End every day with Shavasana', text: 'Lying in Shavasana for 10 minutes before sleep promotes deep relaxation and better rest.' },
  { cat: 'Nutrition 🥗', title: 'Include turmeric in your diet', text: 'Turmeric\'s curcumin has powerful anti-inflammatory properties. Add it to warm milk or curries.' },
  { cat: 'Hydration 💧', title: 'Monitor your urine color', text: 'Pale yellow = well hydrated. Dark yellow = drink more water. It\'s the easiest hydration check!' },
  { cat: 'Exercise 🏃', title: 'Take stairs instead of elevators', text: 'Climbing stairs strengthens leg muscles, burns calories, and improves cardiovascular health.' },
  { cat: 'Mental Health 🧠', title: 'Practice the 4-7-8 breathing technique', text: 'Inhale for 4s, hold for 7s, exhale for 8s. This activates the parasympathetic nervous system.' },
];

let shownTips = [...allTips].sort(() => Math.random() - 0.5);

function renderTips(tips) {
  const grid = document.getElementById('tipsGrid');
  if (!grid) return;
  grid.innerHTML = tips.map(tip => `
    <div class="tip-card reveal">
      <div class="tip-category">${tip.cat}</div>
      <h4>${tip.title}</h4>
      <p>${tip.text}</p>
    </div>
  `).join('');
  // Re-observe new cards
  grid.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('visible');
  });
}

renderTips(shownTips.slice(0, 9));

const shuffleBtn = document.getElementById('shuffleTips');
if (shuffleBtn) {
  shuffleBtn.addEventListener('click', () => {
    shownTips = [...allTips].sort(() => Math.random() - 0.5);
    renderTips(shownTips.slice(0, 9));
    showToast('🔀 Fresh tips loaded!', 'success', 2000);
  });
}

// Set tip of day
const todayTip = allTips[new Date().getDay() % allTips.length];
const todEl = document.getElementById('tipOfDayTitle');
const todText = document.getElementById('tipOfDayText');
if (todEl) todEl.textContent = todayTip.title;
if (todText) todText.textContent = todayTip.text;

// ===== WATER TRACKER =====
const WATER_GOAL = 8;
let waterKey = 'arogya-water-' + new Date().toDateString();
let waterCount = parseInt(localStorage.getItem(waterKey) || '0');

function renderWater() {
  const glasses = document.querySelectorAll('.water-glass');
  const fill = document.getElementById('waterProgressFill');
  const text = document.getElementById('waterProgressText');
  const countEl = document.getElementById('waterCount');

  glasses.forEach((g, i) => g.classList.toggle('filled', i < waterCount));
  const pct = (waterCount / WATER_GOAL) * 100;
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = `${waterCount} / ${WATER_GOAL} glasses`;
  if (countEl) countEl.textContent = waterCount;
}

document.querySelectorAll('.water-glass').forEach((glass, idx) => {
  glass.addEventListener('click', () => {
    waterCount = idx < waterCount ? idx : idx + 1;
    localStorage.setItem(waterKey, waterCount);
    renderWater();
    if (waterCount === WATER_GOAL) showToast('🎉 Daily water goal reached! Great job!', 'success', 3000);
  });
});

renderWater();

// ===== STEP COUNTER =====
let stepCount = parseInt(localStorage.getItem('arogya-steps') || '0');
const STEP_GOAL = 10000;
let lastAccel = null;
let stepThreshold = 1.2;

function updateStepUI() {
  const el = document.getElementById('stepCount');
  const circle = document.getElementById('stepCircle');
  if (el) el.textContent = stepCount.toLocaleString();
  if (circle) {
    const pct = Math.min(stepCount / STEP_GOAL, 1);
    const deg = pct * 360;
    circle.style.background = `conic-gradient(var(--primary) ${deg}deg, var(--bg-alt) ${deg}deg)`;
  }
}

// Manual step add button
const addStepsBtn = document.getElementById('addSteps');
if (addStepsBtn) {
  addStepsBtn.addEventListener('click', () => {
    const val = parseInt(document.getElementById('manualSteps')?.value || '0');
    if (val > 0) {
      stepCount += val;
      localStorage.setItem('arogya-steps', stepCount);
      updateStepUI();
      showToast(`+${val} steps added! 🚶`, 'success', 2000);
    }
  });
}

// DeviceMotion (mobile)
if (window.DeviceMotionEvent) {
  window.addEventListener('devicemotion', (e) => {
    const accel = e.accelerationIncludingGravity;
    if (!accel) return;
    const magnitude = Math.sqrt(accel.x**2 + accel.y**2 + accel.z**2);
    if (lastAccel && Math.abs(magnitude - lastAccel) > stepThreshold) {
      stepCount++;
      localStorage.setItem('arogya-steps', stepCount);
      updateStepUI();
    }
    lastAccel = magnitude;
  });
}

updateStepUI();

// ===== EXERCISE REMINDER =====
const reminderBtn = document.getElementById('setReminder');
if (reminderBtn) {
  reminderBtn.addEventListener('click', () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(perm => {
        if (perm === 'granted') {
          showToast('⏰ Reminder set! We\'ll notify you to exercise.', 'success');
          setTimeout(() => {
            new Notification('🧘 Arogya Yoga Reminder', {
              body: 'Time for your daily yoga session! Just 20 minutes makes a huge difference.',
              icon: '../assets/images/hero_bg.png'
            });
          }, 3600000); // 1 hour
        } else {
          showToast('Please enable notifications to use reminders.', 'warning');
        }
      });
    }
  });
}
