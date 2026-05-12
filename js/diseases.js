// ===== DISEASES PAGE JS =====

const diseases = [
  {
    id: 'stress', emoji: '😤', name: 'Stress', difficulty: 'easy',
    tags: ['Mental Health', 'Pranayama', 'Relaxation'],
    poses: ['Balasana (Child Pose)', 'Shavasana', 'Sukhasana', 'Anulom Vilom'],
    steps: ['Find a quiet, comfortable space.', 'Begin with 5 deep belly breaths.', 'Move into Balasana — hold for 3 minutes.', 'Practice Anulom Vilom (alternate nostril breathing) for 5 minutes.', 'End with 10 minutes of Shavasana.'],
    benefits: ['Reduces cortisol levels by up to 25%', 'Calms the nervous system', 'Improves emotional regulation', 'Promotes deeper, restful sleep'],
    duration: '20-30 min', level: 'Beginner'
  },
  {
    id: 'anxiety', emoji: '😰', name: 'Anxiety', difficulty: 'easy',
    tags: ['Mental Health', 'Breathing', 'Grounding'],
    poses: ['Viparita Karani', '4-7-8 Pranayama', 'Uttanasana', 'Balasana'],
    steps: ['Start with grounding — feel your feet on the mat.', 'Practice 4-7-8 breathing: inhale 4s, hold 7s, exhale 8s.', 'Move into Uttanasana (standing forward bend) for 2 minutes.', 'Transition to Viparita Karani (legs up wall) for 5 minutes.', 'Close with Balasana.'],
    benefits: ['Activates parasympathetic nervous system', 'Reduces racing thoughts', 'Lowers heart rate', 'Improves sense of control and groundedness'],
    duration: '25-35 min', level: 'Beginner'
  },
  {
    id: 'depression', emoji: '😞', name: 'Depression', difficulty: 'medium',
    tags: ['Mental Health', 'Energy', 'Mood'],
    poses: ['Surya Namaskar', 'Bhujangasana', 'Setu Bandhasana', 'Vrikshasana'],
    steps: ['Begin with 5-10 minutes of gentle walking or swaying.', 'Practice 6 rounds of Surya Namaskar at a slow, mindful pace.', 'Hold Bhujangasana for 30 seconds — focus on opening the heart.', 'Move into Setu Bandhasana for chest opening.', 'Balance with Vrikshasana to build focus and confidence.'],
    benefits: ['Boosts serotonin and dopamine naturally', 'Increases energy and motivation', 'Reduces isolation feelings', 'Builds self-confidence through balance poses'],
    duration: '30-40 min', level: 'Intermediate'
  },
  {
    id: 'obesity', emoji: '⚖️', name: 'Obesity', difficulty: 'medium',
    tags: ['Weight Loss', 'Metabolism', 'Strength'],
    poses: ['Surya Namaskar', 'Navasana', 'Trikonasana', 'Utkatasana'],
    steps: ['Warm up with 5 minutes of walking on the spot.', 'Perform 12 rounds of Surya Namaskar — burns ~13.9 cal/round.', 'Hold Navasana (Boat Pose) for 30 seconds — strengthens core.', 'Practice Trikonasana for lateral stretching and toning.', 'End with Utkatasana (Chair Pose) for 45 seconds.'],
    benefits: ['Burns 300-600 calories per hour', 'Boosts metabolism long-term', 'Builds lean muscle mass', 'Reduces stress eating through mindfulness'],
    duration: '45-60 min', level: 'Intermediate'
  },
  {
    id: 'backpain', emoji: '🦴', name: 'Back Pain', difficulty: 'easy',
    tags: ['Spine', 'Core', 'Flexibility'],
    poses: ['Marjaryasana-Bitilasana', 'Balasana', 'Bhujangasana', 'Supta Matsyendrasana'],
    steps: ['Start on all fours in a neutral spine position.', 'Flow through Cat-Cow (Marjaryasana-Bitilasana) for 10 breaths.', 'Rest in Balasana to decompress the spine.', 'Gently move into Bhujangasana — do not force the backbend.', 'Finish with Supta Matsyendrasana (supine twist) on each side.'],
    benefits: ['Strengthens back and core muscles', 'Improves spinal flexibility', 'Reduces muscle tension and spasms', 'Improves posture long-term'],
    duration: '20-30 min', level: 'Beginner'
  },
  {
    id: 'neckpain', emoji: '🤕', name: 'Neck Pain', difficulty: 'easy',
    tags: ['Cervical', 'Shoulders', 'Tension'],
    poses: ['Neck Rolls', 'Bitilasana', 'Garudasana Arms', 'Matsyasana'],
    steps: ['Sit comfortably and gently roll the neck in half circles.', 'Practice shoulder rolls forward and backward — 10 each.', 'Try Garudasana arm position to stretch shoulder blades.', 'Move into gentle Bitilasana (Cow Pose) to open the chest.', 'End with Matsyasana (Fish Pose) if comfortable.'],
    benefits: ['Releases neck and shoulder tension', 'Improves cervical range of motion', 'Reduces computer-related stiffness', 'Prevents future neck strain'],
    duration: '15-20 min', level: 'Beginner'
  },
  {
    id: 'diabetes', emoji: '🩸', name: 'Diabetes', difficulty: 'medium',
    tags: ['Blood Sugar', 'Pancreas', 'Metabolism'],
    poses: ['Vajrasana', 'Mandukasana', 'Paschimottanasana', 'Surya Namaskar'],
    steps: ['Practice Vajrasana immediately after every meal for 10 minutes.', 'In the morning, perform Mandukasana (Frog Pose) — 3 sets of 30 seconds.', 'Flow through Paschimottanasana to massage abdominal organs.', 'Include 6-12 rounds of Surya Namaskar daily.', 'End with Pranayama (Kapalbhati 5 min + Anulom Vilom 5 min).'],
    benefits: ['Stimulates pancreatic function', 'Improves insulin sensitivity', 'Reduces blood glucose levels', 'Manages weight — a key diabetes factor'],
    duration: '35-45 min', level: 'Intermediate'
  },
  {
    id: 'bp', emoji: '💓', name: 'High Blood Pressure', difficulty: 'easy',
    tags: ['Cardiovascular', 'Stress', 'Relaxation'],
    poses: ['Shavasana', 'Sukhasana', 'Setu Bandhasana', 'Paschimottanasana'],
    steps: ['Always begin with 5-10 minutes in Shavasana.', 'Practice Sukhasana with slow, diaphragmatic breathing.', 'Gently perform Setu Bandhasana — avoid if BP is very high.', 'Include Paschimottanasana for calming the nervous system.', 'Never practice inverted poses (Shirshasana) with high BP.'],
    benefits: ['Reduces systolic BP by 5-10 mmHg', 'Lowers stress hormones', 'Improves heart rate variability', 'Reduces medication dependence over time'],
    duration: '20-30 min', level: 'Beginner'
  },
  {
    id: 'migraine', emoji: '🤯', name: 'Migraine', difficulty: 'easy',
    tags: ['Headache', 'Circulation', 'Relaxation'],
    poses: ['Hastapadasana', 'Setu Bandhasana', 'Shavasana', 'Anulom Vilom'],
    steps: ['During a migraine episode: lie in Shavasana in a dark room.', 'Practice slow, calm Anulom Vilom (no forceful breathing).', 'Between episodes: practice Hastapadasana to improve circulation.', 'Setu Bandhasana helps reduce tension headaches.', 'Avoid inverted poses during active migraines.'],
    benefits: ['Reduces migraine frequency', 'Relieves tension in neck and head', 'Improves blood circulation to brain', 'Reduces stress — a major migraine trigger'],
    duration: '15-25 min', level: 'Beginner'
  },
  {
    id: 'insomnia', emoji: '💤', name: 'Insomnia', difficulty: 'easy',
    tags: ['Sleep', 'Relaxation', 'Nervous System'],
    poses: ['Viparita Karani', 'Balasana', 'Shavasana', 'Yoga Nidra'],
    steps: ['1 hour before bed: do gentle stretches for 10 minutes.', 'Practice Viparita Karani (legs up wall) for 10 minutes.', 'Flow into Balasana — stay for 3-5 minutes.', 'Lie in Shavasana and practice Yoga Nidra body scan.', 'Try 4-7-8 breathing until you feel drowsy.'],
    benefits: ['Decreases time to fall asleep', 'Improves sleep quality and duration', 'Reduces nighttime waking', 'Balances melatonin production'],
    duration: '20-30 min', level: 'Beginner'
  },
  {
    id: 'asthma', emoji: '🫁', name: 'Asthma', difficulty: 'medium',
    tags: ['Respiratory', 'Lungs', 'Breathing'],
    poses: ['Sukhasana with Pranayama', 'Bhujangasana', 'Setu Bandhasana', 'Matsyasana'],
    steps: ['Always avoid dusty environments during yoga practice.', 'Start with Sukhasana and practice Ujjayi Pranayama (5 min).', 'Gently perform Bhujangasana to open the chest.', 'Setu Bandhasana expands the chest cavity.', 'Matsyasana (Fish Pose) is excellent for lung expansion.'],
    benefits: ['Improves lung capacity', 'Strengthens respiratory muscles', 'Reduces frequency of attacks', 'Improves oxygen efficiency'],
    duration: '25-35 min', level: 'Intermediate'
  },
  {
    id: 'pcos', emoji: '🌸', name: 'PCOS', difficulty: 'medium',
    tags: ['Hormones', 'Reproductive', 'Metabolism'],
    poses: ['Baddha Konasana', 'Setu Bandhasana', 'Naukasana', 'Surya Namaskar'],
    steps: ['Begin with Baddha Konasana (Butterfly Pose) — 3 minutes.', 'Practice Setu Bandhasana to stimulate the thyroid and ovaries.', 'Include Naukasana (Boat Pose) for core strength.', 'Perform 6 rounds of Surya Namaskar.', 'End with Kapalbhati Pranayama for 10 minutes.'],
    benefits: ['Regulates menstrual cycle', 'Reduces insulin resistance', 'Balances reproductive hormones', 'Helps with weight management'],
    duration: '35-45 min', level: 'Intermediate'
  },
  {
    id: 'thyroid', emoji: '🦋', name: 'Thyroid', difficulty: 'medium',
    tags: ['Hormones', 'Metabolism', 'Energy'],
    poses: ['Sarvangasana', 'Halasana', 'Matsyasana', 'Ujjayi Pranayama'],
    steps: ['Warm up with gentle neck exercises (avoid if hyperthyroid).', 'Practice Sarvangasana (Shoulder Stand) for 1-3 minutes.', 'Transition into Halasana (Plow Pose) for thyroid stimulation.', 'Counter with Matsyasana (Fish Pose) to stretch the thyroid area.', 'Practice Ujjayi Pranayama for 10 minutes.'],
    benefits: ['Stimulates thyroid gland function', 'Regulates metabolism', 'Improves energy levels', 'Balances hormonal output'],
    duration: '30-40 min', level: 'Intermediate'
  },
  {
    id: 'kneepain', emoji: '🦵', name: 'Knee Pain', difficulty: 'easy',
    tags: ['Joints', 'Strength', 'Flexibility'],
    poses: ['Tadasana', 'Virabhadrasana I', 'Setu Bandhasana', 'Supta Padangusthasana'],
    steps: ['Begin with gentle knee circles — 10 in each direction.', 'Practice Tadasana to build leg alignment awareness.', 'Gentle Virabhadrasana I strengthens supporting muscles.', 'Setu Bandhasana builds knee-stabilizing glute strength.', 'Supta Padangusthasana (reclined leg stretch) improves flexibility.'],
    benefits: ['Strengthens muscles around the knee', 'Improves joint stability', 'Reduces inflammation', 'Improves range of motion'],
    duration: '20-30 min', level: 'Beginner'
  }
];

// Render disease cards
function renderDiseases(list) {
  const grid = document.getElementById('diseasesGrid');
  if (!grid) return;
  grid.innerHTML = list.map(d => `
    <div class="disease-card reveal" onclick="openDiseaseModal('${d.id}')">
      <div class="disease-card-header">
        <span class="disease-emoji">${d.emoji}</span>
        <h3>${d.name}</h3>
        <span class="disease-poses-count">${d.poses.length} poses</span>
      </div>
      <div class="disease-card-body">
        <div class="disease-tags">${d.tags.map(t => `<span class="disease-tag">${t}</span>`).join('')}</div>
        <div class="disease-card-footer">
          <span class="view-btn"><i class="fas fa-arrow-right"></i> View Poses</span>
          <div class="difficulty-dot difficulty-${d.difficulty}" title="${d.level}"></div>
        </div>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.reveal').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 100);
  });
}

renderDiseases(diseases);

// Search filter
const searchInput = document.getElementById('diseaseSearch');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    renderDiseases(diseases.filter(d =>
      d.name.toLowerCase().includes(q) || d.tags.some(t => t.toLowerCase().includes(q))
    ));
  });
}

// Modal
window.openDiseaseModal = function(id) {
  const d = diseases.find(x => x.id === id);
  if (!d) return;
  const modal = document.getElementById('diseaseModal');
  if (!modal) return;
  modal.querySelector('.disease-modal-emoji').textContent = d.emoji;
  modal.querySelector('.disease-modal-name').textContent = d.name;
  modal.querySelector('.disease-modal-level').textContent = `${d.level} • ${d.duration}`;
  modal.querySelector('.pose-recs').innerHTML = d.poses.map(p =>
    `<div class="pose-rec-card"><h4><i class="fas fa-leaf"></i> ${p}</h4></div>`
  ).join('');
  modal.querySelector('.steps-list').innerHTML = d.steps.map((s, i) =>
    `<li><span class="step-num">${i+1}</span>${s}</li>`
  ).join('');
  modal.querySelector('.benefits-list').innerHTML = d.benefits.map(b =>
    `<li>${b}</li>`
  ).join('');
  openModal('diseaseModal');
};
