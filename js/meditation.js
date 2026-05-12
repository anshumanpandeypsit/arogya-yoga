// ===== MEDITATION PAGE JS =====

// Breathing patterns: [inhale, hold, exhale, hold2] in seconds
const patterns = {
  '4-4-4-4': { name: 'Box Breathing', in: 4, hold1: 4, out: 4, hold2: 4 },
  '4-7-8': { name: '4-7-8 Calm', in: 4, hold1: 7, out: 8, hold2: 0 },
  '2-1-4-1': { name: 'Relax Breath', in: 2, hold1: 1, out: 4, hold2: 1 },
};

let activePattern = patterns['4-4-4-4'];
let breathingActive = false;
let breathPhase = 0;
let breathTimer = null;
let sessionTimer = null;
let sessionDuration = 5 * 60; // 5 min default
let sessionRemaining = sessionDuration;
let audioCtx = null;
let activeSound = null;

const circle = document.getElementById('breathingCircle');
const phaseLabel = document.getElementById('breathPhase');
const countdown = document.getElementById('breathCountdown');
const startBtn = document.getElementById('startBreathing');
const sessionDisplay = document.getElementById('sessionTimer');

// Pattern selector
document.querySelectorAll('.pattern-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.pattern-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    activePattern = patterns[card.dataset.pattern];
    stopBreathing();
  });
});

// Session selector
document.querySelectorAll('.session-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.session-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    sessionDuration = parseInt(btn.dataset.minutes) * 60;
    sessionRemaining = sessionDuration;
    updateSessionDisplay();
    stopBreathing();
  });
});

function updateSessionDisplay() {
  if (!sessionDisplay) return;
  const m = Math.floor(sessionRemaining / 60).toString().padStart(2, '0');
  const s = (sessionRemaining % 60).toString().padStart(2, '0');
  sessionDisplay.textContent = `${m}:${s}`;
}

function runPhase(phase, duration, label, circleClass) {
  if (!breathingActive) return;
  if (phaseLabel) phaseLabel.textContent = label;
  if (circle) {
    circle.className = 'breathing-main-circle';
    void circle.offsetWidth;
    if (circleClass) {
      circle.style.animationDuration = `${duration}s`;
      circle.classList.add(circleClass);
    }
  }
  let count = duration;
  if (countdown) countdown.textContent = count;
  const tick = setInterval(() => {
    count--;
    if (countdown) countdown.textContent = Math.max(count, 0);
    if (count <= 0) { clearInterval(tick); nextPhase(phase); }
  }, 1000);
  breathTimer = tick;
}

function nextPhase(current) {
  if (!breathingActive) return;
  const { in: i, hold1: h1, out: o, hold2: h2 } = activePattern;
  const phases = [
    { dur: i, label: 'Inhale 🌬️', cls: 'inhale' },
    ...(h1 ? [{ dur: h1, label: 'Hold 🤲', cls: 'hold' }] : []),
    { dur: o, label: 'Exhale 💨', cls: 'exhale' },
    ...(h2 ? [{ dur: h2, label: 'Hold 🤲', cls: 'hold' }] : []),
  ];
  const next = (current + 1) % phases.length;
  breathPhase = next;
  const p = phases[next];
  runPhase(next, p.dur, p.label, p.cls);
}

function startBreathing() {
  breathingActive = true;
  if (startBtn) { startBtn.textContent = 'Stop'; startBtn.classList.add('btn-outline'); startBtn.classList.remove('btn-primary'); }
  sessionRemaining = sessionDuration;
  sessionTimer = setInterval(() => {
    sessionRemaining--;
    updateSessionDisplay();
    if (sessionRemaining <= 0) { stopBreathing(); showToast('🎉 Great session! You completed your meditation.', 'success', 4000); }
  }, 1000);
  runPhase(-1, activePattern.in, 'Inhale 🌬️', 'inhale');
}

function stopBreathing() {
  breathingActive = false;
  clearInterval(breathTimer);
  clearInterval(sessionTimer);
  if (startBtn) { startBtn.textContent = 'Start Session'; startBtn.classList.remove('btn-outline'); startBtn.classList.add('btn-primary'); }
  if (circle) circle.className = 'breathing-main-circle';
  if (phaseLabel) phaseLabel.textContent = 'Press Start';
  if (countdown) countdown.textContent = '';
  sessionRemaining = sessionDuration;
  updateSessionDisplay();
}

if (startBtn) {
  startBtn.addEventListener('click', () => {
    if (breathingActive) stopBreathing(); else startBreathing();
  });
}

// Ambient sounds via Web Audio API
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function createAmbientSound(type) {
  const ctx = getAudioCtx();
  const nodes = [];

  if (type === 'rain') {
    const bufferSize = 2 * ctx.sampleRate;
    const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buf;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    const gain = ctx.createGain();
    gain.gain.value = 0.15;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    nodes.push(source, gain);
  } else if (type === 'bowl') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 432;
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    setInterval(() => {
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4);
      setTimeout(() => gain.gain.setValueAtTime(0.08, ctx.currentTime + 0.5), 4000);
    }, 5000);
    nodes.push(osc, gain);
  } else if (type === 'om') {
    [136.1, 272.2, 408.3].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = i === 0 ? 'sine' : 'triangle';
      gain.gain.value = 0.04 - i * 0.01;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      nodes.push(osc, gain);
    });
  } else if (type === 'forest') {
    const bufferSize = 4 * ctx.sampleRate;
    const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.3;
    const source = ctx.createBufferSource();
    source.buffer = buf;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 600;
    filter.Q.value = 0.5;
    const gain = ctx.createGain();
    gain.gain.value = 0.1;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    nodes.push(source, gain);
  }
  return nodes;
}

let currentSoundNodes = [];

document.querySelectorAll('.sound-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.sound;
    const isActive = btn.classList.contains('active');

    // Stop all
    currentSoundNodes.forEach(n => { try { n.stop?.(); n.disconnect?.(); } catch (e) {} });
    currentSoundNodes = [];
    document.querySelectorAll('.sound-btn').forEach(b => b.classList.remove('active'));

    if (!isActive) {
      btn.classList.add('active');
      currentSoundNodes = createAmbientSound(type);
      showToast(`🎵 ${btn.querySelector('span').textContent} playing`, 'info', 2000);
    } else {
      showToast('Sound stopped', 'info', 1500);
    }
  });
});

updateSessionDisplay();
