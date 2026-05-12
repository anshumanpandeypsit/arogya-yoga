// ===== POSES PAGE JS =====

const poses = [
  {
    id: 'tadasana', emoji: '🧍', name: 'Tadasana', sanskrit: 'Mountain Pose',
    difficulty: 'easy', duration: '30-60 sec', category: 'standing',
    diseases: ['Back Pain', 'Knee Pain', 'Posture'],
    description: 'The foundation of all standing poses. Improves posture, balance, and body awareness.',
    steps: [
      'Stand with feet together or hip-width apart.',
      'Distribute weight evenly across both feet.',
      'Engage thigh muscles and lift kneecaps.',
      'Lengthen spine — imagine a string pulling you up.',
      'Relax shoulders away from ears.',
      'Arms alongside body, palms facing forward.',
      'Breathe steadily and hold for 30-60 seconds.'
    ],
    benefits: ['Improves posture and body awareness', 'Strengthens thighs, knees, and ankles', 'Firms abdomen and buttocks', 'Relieves sciatica and flat feet']
  },
  {
    id: 'bhujangasana', emoji: '🐍', name: 'Bhujangasana', sanskrit: 'Cobra Pose',
    difficulty: 'easy', duration: '15-30 sec', category: 'prone',
    diseases: ['Back Pain', 'Asthma', 'Depression'],
    description: 'A gentle backbend that strengthens the spine and opens the chest.',
    steps: [
      'Lie on your stomach with legs extended behind.',
      'Place palms under shoulders, elbows close to body.',
      'Press the tops of feet and thighs into the mat.',
      'Inhale and lift chest off the mat using back muscles.',
      'Keep elbows slightly bent — do not lock them.',
      'Open the chest and gently look up.',
      'Hold for 15-30 seconds, exhale and release.'
    ],
    benefits: ['Strengthens spine and back muscles', 'Opens chest and lungs', 'Stimulates abdominal organs', 'Relieves stress and fatigue']
  },
  {
    id: 'vajrasana', emoji: '⚡', name: 'Vajrasana', sanskrit: 'Diamond/Thunderbolt Pose',
    difficulty: 'easy', duration: '5-10 min', category: 'kneeling',
    diseases: ['Diabetes', 'Digestive Issues', 'Back Pain'],
    description: 'The only yoga pose recommended after meals. Aids digestion and calms the mind.',
    steps: [
      'Kneel on the mat with knees together.',
      'Sit back on your heels.',
      'Keep spine erect and hands on knees.',
      'Relax shoulders and close eyes.',
      'Breathe naturally and hold for 5-10 minutes.',
      'Especially effective when done immediately after meals.'
    ],
    benefits: ['Aids digestion and relieves constipation', 'Strengthens pelvic floor muscles', 'Calms the mind', 'Reduces menstrual discomfort']
  },
  {
    id: 'surya', emoji: '☀️', name: 'Surya Namaskar', sanskrit: 'Sun Salutation',
    difficulty: 'medium', duration: '5-12 rounds', category: 'flow',
    diseases: ['Obesity', 'Depression', 'Diabetes', 'PCOS'],
    description: 'A complete full-body workout — 12 poses that activate every muscle group.',
    steps: [
      'Begin in Pranamasana (Prayer Pose) at the mat edge.',
      'Inhale: Hasta Uttanasana — arms overhead, backbend.',
      'Exhale: Hastapadasana — forward fold.',
      'Inhale: Equestrian Pose — right leg back.',
      'Hold: Plank Pose with straight spine.',
      'Exhale: Ashtanga Namaskar — lower knees, chest, chin.',
      'Inhale: Bhujangasana (Cobra). Then push back to Adho Mukha (Downward Dog).',
      'Repeat sequence on opposite side to complete one round.'
    ],
    benefits: ['Burns 13.9 calories per round', 'Improves flexibility and strength', 'Balances hormones', 'Boosts cardiovascular health']
  },
  {
    id: 'tree', emoji: '🌳', name: 'Tree Pose', sanskrit: 'Vrikshasana',
    difficulty: 'medium', duration: '30-60 sec each side', category: 'standing',
    diseases: ['Anxiety', 'Depression', 'Knee Pain'],
    description: 'A balancing pose that builds focus, confidence, and lower body strength.',
    steps: [
      'Stand in Tadasana. Shift weight onto left foot.',
      'Bend right knee and place foot on inner left thigh (or calf, not knee).',
      'Press foot and thigh against each other for stability.',
      'Bring hands to prayer position at heart or raise overhead.',
      'Fix gaze on a steady point for balance.',
      'Hold for 30-60 seconds, then switch sides.'
    ],
    benefits: ['Improves balance and concentration', 'Strengthens ankles and calves', 'Tones leg muscles', 'Builds mental focus and confidence']
  },
  {
    id: 'child', emoji: '🧒', name: 'Child Pose', sanskrit: 'Balasana',
    difficulty: 'easy', duration: '1-5 min', category: 'restorative',
    diseases: ['Stress', 'Anxiety', 'Back Pain', 'Insomnia'],
    description: 'A restful, nurturing pose that gently stretches the lower back and calms the mind.',
    steps: [
      'Kneel with knees wide apart, big toes touching.',
      'Sit back toward your heels.',
      'Extend arms forward on the mat, forehead down.',
      'Let chest sink toward the floor.',
      'Breathe deeply into the back body.',
      'Hold for 1-5 minutes — return here anytime you need rest.'
    ],
    benefits: ['Calms the central nervous system', 'Gently stretches lower back and hips', 'Relieves fatigue and stress', 'Ideal rest pose between challenging asanas']
  },
  {
    id: 'catcow', emoji: '🐄', name: 'Cat-Cow Pose', sanskrit: 'Marjaryasana-Bitilasana',
    difficulty: 'easy', duration: '10-20 breaths', category: 'prone',
    diseases: ['Back Pain', 'Neck Pain', 'Stress'],
    description: 'A flowing warm-up that lubricates the spine and coordinates breath with movement.',
    steps: [
      'Start on hands and knees in a tabletop position.',
      'Wrists under shoulders, knees under hips.',
      'Inhale: Drop belly, lift chest and tailbone (Cow).',
      'Exhale: Round spine toward ceiling, tuck chin (Cat).',
      'Flow slowly with breath for 10-20 rounds.',
      'Let the movement be fluid and natural.'
    ],
    benefits: ['Warms up and lubricates the spine', 'Improves spinal flexibility', 'Relieves back and neck tension', 'Massages digestive organs']
  },
  {
    id: 'cobra', emoji: '🐉', name: 'Cobra Pose', sanskrit: 'Bhujangasana II',
    difficulty: 'medium', duration: '20-30 sec', category: 'prone',
    diseases: ['Asthma', 'Back Pain', 'Depression', 'Thyroid'],
    description: 'A deeper backbend variation that powerfully opens the chest and strengthens the back.',
    steps: [
      'Lie prone, palms by lower ribs.',
      'Press pubic bone and thighs firmly down.',
      'Inhale: Lift chest higher than Bhujangasana.',
      'Straighten elbows more while keeping shoulders down.',
      'Head back, chest forward and up.',
      'Hold 20-30 seconds. Lower on exhale.'
    ],
    benefits: ['Deeply opens chest and lungs', 'Strengthens entire back chain', 'Stimulates thyroid gland', 'Energizing and mood-lifting']
  },
  {
    id: 'meditation', emoji: '🧘', name: 'Meditation Pose', sanskrit: 'Sukhasana',
    difficulty: 'easy', duration: '10-30 min', category: 'seated',
    diseases: ['Stress', 'Anxiety', 'Depression', 'High BP', 'Insomnia'],
    description: 'The classic cross-legged seated pose for all meditation and pranayama practices.',
    steps: [
      'Sit on floor or folded blanket for elevated hips.',
      'Cross legs comfortably — left foot under right shin.',
      'Rest hands on knees — palms up (receptive) or down (grounding).',
      'Lengthen spine upward, relax shoulders.',
      'Gently close eyes and bring attention to breath.',
      'Remain still for your chosen meditation duration.'
    ],
    benefits: ['Calms the mind and reduces anxiety', 'Improves focus and concentration', 'Reduces blood pressure', 'Connects to inner peace and clarity']
  },
  {
    id: 'shavasana', emoji: '😌', name: 'Shavasana', sanskrit: 'Corpse Pose',
    difficulty: 'easy', duration: '5-20 min', category: 'restorative',
    diseases: ['Stress', 'Anxiety', 'High BP', 'Insomnia', 'Depression'],
    description: 'The most important pose in yoga — conscious relaxation that integrates the practice.',
    steps: [
      'Lie on your back with legs slightly apart.',
      'Arms alongside body, palms facing up.',
      'Close eyes and let feet fall open naturally.',
      'Consciously relax each body part from toes to head.',
      'Let go of breath control — breathe naturally.',
      'Remain completely still for 5-20 minutes.',
      'To come out: wiggle fingers and toes, roll to one side, rise slowly.'
    ],
    benefits: ['Deep physical and mental relaxation', 'Reduces blood pressure and heart rate', 'Integrates the benefits of the yoga session', 'Reduces chronic stress and insomnia']
  }
];

// Render poses
function renderPoses(list) {
  const grid = document.getElementById('posesGrid');
  if (!grid) return;
  grid.innerHTML = list.map(p => `
    <div class="pose-card reveal" onclick="openPoseModal('${p.id}')">
      <div class="pose-card-img">
        <span class="pose-emoji-large">${p.emoji}</span>
        <div class="pose-card-overlay">
          <button class="btn btn-primary" onclick="event.stopPropagation();openPoseModal('${p.id}')">
            <i class="fas fa-play"></i> Start Exercise
          </button>
        </div>
      </div>
      <div class="pose-card-body">
        <div class="pose-card-top">
          <div>
            <h3>${p.name}</h3>
            <p class="pose-sanskrit">${p.sanskrit}</p>
          </div>
          <span class="badge badge-${p.difficulty}">${p.difficulty}</span>
        </div>
        <p>${p.description}</p>
        <div class="pose-diseases">${p.diseases.map(d => `<span class="pose-disease-tag">${d}</span>`).join('')}</div>
        <div class="pose-card-footer">
          <span class="pose-duration"><i class="fas fa-clock"></i> ${p.duration}</span>
          <button class="btn btn-sm btn-outline" onclick="event.stopPropagation();savePose('${p.id}')">
            <i class="fas fa-heart"></i> Save
          </button>
        </div>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.reveal').forEach(el => setTimeout(() => el.classList.add('visible'), 100));
}

renderPoses(poses);

// Filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    renderPoses(cat === 'all' ? poses : poses.filter(p => p.category === cat));
  });
});

// Pose modal
let timerInterval = null;
let timerSeconds = 0;
let timerRunning = false;

window.openPoseModal = function(id) {
  const p = poses.find(x => x.id === id);
  if (!p) return;
  const m = document.getElementById('poseModal');
  if (!m) return;
  m.querySelector('.pose-modal-emoji').textContent = p.emoji;
  m.querySelector('.pose-modal-name').textContent = p.name;
  m.querySelector('.pose-modal-sanskrit').textContent = p.sanskrit;
  m.querySelector('.pose-steps').innerHTML = p.steps.map((s, i) =>
    `<li><span class="step-num">${i+1}</span>${s}</li>`
  ).join('');
  m.querySelector('.pose-benefits').innerHTML = p.benefits.map(b => `<li>${b}</li>`).join('');
  m.querySelector('.pose-diseases-list').innerHTML = p.diseases.map(d => `<span class="pose-disease-tag">${d}</span>`).join('');

  // Voice guide
  m.querySelector('.voice-guide-btn')?.addEventListener('click', () => {
    speakText(`${p.name}, also known as ${p.sanskrit}. ${p.description} Here are the steps: ${p.steps.join('. ')}`);
  });

  resetTimer();
  openModal('poseModal');
};

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerSeconds = 0;
  const display = document.getElementById('timerDisplay');
  if (display) display.textContent = '00:00';
  const startBtn = document.getElementById('timerStart');
  if (startBtn) startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
}

document.getElementById('timerStart')?.addEventListener('click', () => {
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timerStart').innerHTML = '<i class="fas fa-play"></i> Resume';
  } else {
    timerRunning = true;
    document.getElementById('timerStart').innerHTML = '<i class="fas fa-pause"></i> Pause';
    timerInterval = setInterval(() => {
      timerSeconds++;
      const m = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
      const s = (timerSeconds % 60).toString().padStart(2, '0');
      const display = document.getElementById('timerDisplay');
      if (display) display.textContent = `${m}:${s}`;
    }, 1000);
  }
});

document.getElementById('timerReset')?.addEventListener('click', resetTimer);

// Save pose
window.savePose = function(id) {
  const p = poses.find(x => x.id === id);
  if (!p) return;
  const favs = JSON.parse(localStorage.getItem('arogya-favorites') || '[]');
  if (favs.find(f => f.id === id)) {
    showToast(`${p.name} already saved!`, 'info', 2000);
    return;
  }
  favs.push({ id: p.id, name: p.name, emoji: p.emoji, duration: p.duration });
  localStorage.setItem('arogya-favorites', JSON.stringify(favs));
  showToast(`❤️ ${p.name} saved to favorites!`, 'success');
};
