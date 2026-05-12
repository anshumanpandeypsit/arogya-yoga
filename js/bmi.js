// ===== BMI CALCULATOR JS =====

const heightInput = document.getElementById('heightInput');
const weightInput = document.getElementById('weightInput');
const ageInput = document.getElementById('ageInput');
const heightSlider = document.getElementById('heightSlider');
const weightSlider = document.getElementById('weightSlider');
const bmiNumber = document.getElementById('bmiNumber');
const bmiCategory = document.getElementById('bmiCategory');
const bmiMarker = document.getElementById('bmiMarker');
const suggestionsList = document.getElementById('suggestionsList');
const bmiHistory = JSON.parse(localStorage.getItem('arogya-bmi-history') || '[]');
let unit = 'metric';
let selectedGender = 'male';

// Sync sliders
if (heightSlider && heightInput) {
  heightSlider.addEventListener('input', () => { heightInput.value = heightSlider.value; calculateBMI(); });
  heightInput.addEventListener('input', () => { heightSlider.value = heightInput.value; calculateBMI(); });
}
if (weightSlider && weightInput) {
  weightSlider.addEventListener('input', () => { weightInput.value = weightSlider.value; calculateBMI(); });
  weightInput.addEventListener('input', () => { weightSlider.value = weightInput.value; calculateBMI(); });
}

// Unit toggle
document.querySelectorAll('.unit-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.unit-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    unit = btn.dataset.unit;
    updateUnitLabels();
    calculateBMI();
  });
});

// Gender selector
document.querySelectorAll('.gender-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.gender-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedGender = btn.dataset.gender;
  });
});

function updateUnitLabels() {
  const hUnit = document.getElementById('heightUnit');
  const wUnit = document.getElementById('weightUnit');
  if (hUnit) hUnit.textContent = unit === 'metric' ? 'cm' : 'ft';
  if (wUnit) wUnit.textContent = unit === 'metric' ? 'kg' : 'lbs';
}

function calculateBMI() {
  let h = parseFloat(heightInput?.value);
  let w = parseFloat(weightInput?.value);
  if (!h || !w || h <= 0 || w <= 0) return;

  let bmi;
  if (unit === 'metric') {
    const hm = h / 100;
    bmi = w / (hm * hm);
  } else {
    bmi = (703 * w) / (h * h * 144);
  }

  bmi = Math.round(bmi * 10) / 10;

  if (bmiNumber) {
    bmiNumber.textContent = bmi.toFixed(1);
    bmiNumber.style.animation = 'none';
    requestAnimationFrame(() => { bmiNumber.style.animation = 'fadeInUp 0.4s ease'; });
  }

  const { cat, color, desc, suggestions, markerPct } = getBMIInfo(bmi);

  if (bmiCategory) {
    bmiCategory.textContent = cat;
    bmiCategory.className = 'bmi-category-badge';
    bmiCategory.style.background = color + '33';
    bmiCategory.style.color = color;
    bmiCategory.style.border = `1px solid ${color}`;
  }

  if (bmiMarker) bmiMarker.style.left = `${Math.min(Math.max(markerPct, 2), 98)}%`;

  if (suggestionsList) {
    suggestionsList.innerHTML = suggestions.map(s =>
      `<div class="suggestion-item"><i class="fas fa-leaf"></i><p>${s}</p></div>`
    ).join('');
  }

  const descEl = document.getElementById('bmiDesc');
  if (descEl) descEl.textContent = desc;
}

function getBMIInfo(bmi) {
  if (bmi < 18.5) return {
    cat: 'Underweight', color: '#3b82f6', markerPct: (bmi / 18.5) * 25,
    desc: 'Your BMI indicates you are underweight. Consider a nutrient-rich diet and strength-building yoga.',
    suggestions: [
      'Practice Vajrasana after every meal to improve digestion and nutrient absorption.',
      'Include Surya Namaskar (6 rounds/day) to build strength gradually.',
      'Focus on high-protein foods: lentils, paneer, nuts, and whole grains.',
      'Ensure 7-8 hours of quality sleep for healthy weight gain.',
    ]
  };
  if (bmi < 25) return {
    cat: 'Healthy Weight', color: '#22c55e', markerPct: 25 + ((bmi - 18.5) / 6.5) * 25,
    desc: 'Great job! Your BMI is in the healthy range. Maintain with regular yoga and balanced nutrition.',
    suggestions: [
      'Continue 30 minutes of yoga daily — try Tadasana, Tree Pose, and Warrior series.',
      'Stay hydrated: 8-10 glasses of water per day.',
      'Practice Pranayama (breathing exercises) 10 min/day for mental wellness.',
      'Get annual health checkups to maintain your healthy status.',
    ]
  };
  if (bmi < 30) return {
    cat: 'Overweight', color: '#f59e0b', markerPct: 50 + ((bmi - 25) / 5) * 25,
    desc: 'Your BMI is slightly above healthy range. Consistent yoga and mindful eating will help.',
    suggestions: [
      'Start with 12 rounds of Surya Namaskar daily — burns ~250 calories.',
      'Add Trikonasana, Virabhadrasana, and Utkatasana for fat burning.',
      'Reduce sugar and refined carbs; increase fiber-rich vegetables.',
      'Track water intake — aim for 3 liters per day to boost metabolism.',
    ]
  };
  return {
    cat: 'Obese', color: '#ef4444', markerPct: 75 + Math.min(((bmi - 30) / 10) * 25, 23),
    desc: 'Your BMI indicates obesity. Yoga combined with diet changes can significantly improve health.',
    suggestions: [
      'Begin with gentle poses: Balasana, Tadasana, Sukhasana — 20 min/day.',
      'Walk 30 minutes daily alongside yoga practice.',
      'Consult a healthcare provider for a personalized wellness plan.',
      'Practice Kapalbhati Pranayama (10 min/day) to boost metabolism.',
    ]
  };
}

// Save to history
const calcBtn = document.getElementById('calcBmiBtn');
if (calcBtn) {
  calcBtn.addEventListener('click', () => {
    calculateBMI();
    const bmi = parseFloat(bmiNumber?.textContent);
    if (bmi) {
      bmiHistory.push({ date: new Date().toLocaleDateString('en-IN'), bmi });
      if (bmiHistory.length > 10) bmiHistory.shift();
      localStorage.setItem('arogya-bmi-history', JSON.stringify(bmiHistory));
      showToast('BMI saved to your history! 📊', 'success');
      renderHistory();
    }
  });
}

function renderHistory() {
  const histList = document.getElementById('bmiHistoryList');
  if (!histList) return;
  histList.innerHTML = bmiHistory.slice().reverse().map(h =>
    `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.875rem;">
      <span style="color:var(--text-muted)">${h.date}</span>
      <strong style="color:var(--primary)">${h.bmi}</strong>
    </div>`
  ).join('') || '<p style="color:var(--text-muted);font-size:0.875rem;">No history yet. Calculate your BMI to start tracking!</p>';
}

// Init
renderHistory();
if (heightInput) calculateBMI();
