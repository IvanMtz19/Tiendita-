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

// NPC Voices via Web Speech API (es-MX) with separate Male / Female voice matching
const VOICE_PROFILES = {
  chismosa: { gender: 'female', pitch: 1.18, rate: 1.08, fallbackPitch: 1.38 },
  fiador: { gender: 'male', pitch: 0.92, rate: 0.96, fallbackPitch: 0.78 },
  godin: { gender: 'male', pitch: 1.04, rate: 1.22, fallbackPitch: 0.95 },
  mecanico: { gender: 'male', pitch: 0.88, rate: 0.98, fallbackPitch: 0.74 },
  enfermera: { gender: 'female', pitch: 1.12, rate: 1.02, fallbackPitch: 1.32 },
  nini: { gender: 'male', pitch: 1.06, rate: 1.12, fallbackPitch: 0.98 },
  taxista: { gender: 'male', pitch: 0.9, rate: 1.0, fallbackPitch: 0.76 },
  estudiante: { gender: 'female', pitch: 1.22, rate: 1.1, fallbackPitch: 1.44 },
  panadero: { gender: 'male', pitch: 0.84, rate: 0.92, fallbackPitch: 0.7 },
};

const FEMALE_VOICE_RE = /paulina|sabina|dalia|monica|helena|luciana|marisol|valeria|ximena|camila|laura|sofia|elena|isabela|carmen|paloma|female|mujer|zira/i;
const MALE_VOICE_RE = /raul|jorge|juan|diego|pablo|alonso|carlos|miguel|antonio|mateo|andres|enrique|alvaro|tomas|male|hombre|david/i;

function pickSpanishVoice(gender) {
  const voices = window.speechSynthesis?.getVoices() || [];
  const esVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (esVoices.length === 0) return { voice: null, matchedGender: false };

  const pattern = gender === 'female' ? FEMALE_VOICE_RE : MALE_VOICE_RE;
  const mxMatch = esVoices.find((v) => v.lang.toLowerCase().startsWith('es-mx') && pattern.test(v.name));
  if (mxMatch) return { voice: mxMatch, matchedGender: true };

  const anyEsMatch = esVoices.find((v) => pattern.test(v.name));
  if (anyEsMatch) return { voice: anyEsMatch, matchedGender: true };

  const mxDefault = esVoices.find((v) => v.lang.toLowerCase().startsWith('es-mx')) || esVoices[0];
  return { voice: mxDefault, matchedGender: false };
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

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
    const profile = VOICE_PROFILES[neighborId] || { gender: 'male', pitch: 1.0, rate: 1.0, fallbackPitch: 0.9 };
    const { voice, matchedGender } = pickSpanishVoice(profile.gender);
    if (voice) utter.voice = voice;

    utter.pitch = matchedGender ? profile.pitch : profile.fallbackPitch;
    utter.rate = profile.rate;
    utter.volume = 0.85;

    window.speechSynthesis.speak(utter);
  } catch {
    // Speech synthesis optional
  }
}
