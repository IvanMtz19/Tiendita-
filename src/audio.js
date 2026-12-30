// Motor de audio retro (Web Audio API) + voces de NPCs (Web Speech API es-MX)

let audioCtx = null;
let musicInterval = null;
let musicStep = 0;
let musicEnabled = true;
let voiceEnabled = true;

function getCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(freqs, duration = 0.22, type = 'square', volume = 0.06) {
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    freqs.forEach(([freq, offset]) => {
      osc.frequency.setValueAtTime(freq, now + offset);
    });
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  } catch {
    // Audio optional
  }
}

export function playCoinSound() {
  playTone([[659.25, 0], [880, 0.05], [1318.5, 0.1]], 0.28, 'square', 0.055);
}

export function playBuzzSound() {
  playTone([[196, 0], [146.83, 0.09]], 0.24, 'sawtooth', 0.055);
}

export function playArriveSound() {
  playTone([[523.25, 0], [659.25, 0.08]], 0.18, 'triangle', 0.045);
}

export function playShutterSound() {
  playTone([[160, 0], [120, 0.08], [95, 0.16]], 0.26, 'sawtooth', 0.05);
}

export function playBarkSound() {
  playTone([[320, 0], [210, 0.06], [340, 0.14], [190, 0.2]], 0.28, 'square', 0.05);
}

export function playAlarmSound() {
  playTone([[740, 0], [520, 0.12], [740, 0.24]], 0.38, 'square', 0.05);
}

// Soft retro neighborhood marimba/cumbia-style background loop
const MELODY = [392, 0, 440, 493.88, 523.25, 0, 493.88, 440, 392, 0, 329.63, 392, 440, 0, 392, 0];
const BASS = [130.81, 0, 196, 0, 146.83, 0, 196, 0, 130.81, 0, 196, 0, 164.81, 0, 196, 0];

export function setMusicEnabled(enabled) {
  musicEnabled = enabled;
  if (!enabled && musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  } else if (enabled && !musicInterval) {
    startBackgroundMusic();
  }
}

export function startBackgroundMusic() {
  if (!musicEnabled || musicInterval) return;
  musicInterval = setInterval(() => {
    if (!musicEnabled || document.hidden) return;
    const ctx = audioCtx;
    if (!ctx || ctx.state !== 'running') return;

    const note = MELODY[musicStep % MELODY.length];
    const bass = BASS[musicStep % BASS.length];
    if (note > 0) playTone([[note, 0]], 0.16, 'triangle', 0.022);
    if (bass > 0) playTone([[bass, 0]], 0.18, 'sine', 0.028);
    musicStep += 1;
  }, 260);
}

export function unlockAudio() {
  getCtx();
  if (musicEnabled) startBackgroundMusic();
}

// NPC Voices via Web Speech API (es-MX)
const VOICE_PROFILES = {
  chismosa: { pitch: 1.28, rate: 1.08 },
  fiador: { pitch: 0.85, rate: 0.96 },
  godin: { pitch: 1.02, rate: 1.22 },
  mecanico: { pitch: 0.82, rate: 0.98 },
  enfermera: { pitch: 1.22, rate: 1.02 },
  nini: { pitch: 1.05, rate: 1.12 },
  taxista: { pitch: 0.88, rate: 1.0 },
  estudiante: { pitch: 1.32, rate: 1.1 },
  panadero: { pitch: 0.78, rate: 0.92 },
};

export function setVoiceEnabled(enabled) {
  voiceEnabled = enabled;
  if (!enabled && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function speakDialogue(text, neighborId = 'fiador') {
  if (!voiceEnabled || !window.speechSynthesis || !text) return;
  try {
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/\*/g, '');
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'es-MX';
    const profile = VOICE_PROFILES[neighborId] || { pitch: 1.0, rate: 1.0 };
    utter.pitch = profile.pitch;
    utter.rate = profile.rate;
    utter.volume = 0.85;

    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find((v) => v.lang.toLowerCase().startsWith('es-mx'))
      || voices.find((v) => v.lang.toLowerCase().startsWith('es'));
    if (esVoice) utter.voice = esVoice;

    window.speechSynthesis.speak(utter);
  } catch {
    // Speech synthesis optional
  }
}
