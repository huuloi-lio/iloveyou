// Lightweight Web Audio API crystalline chimes for tactile holiday interactions.
// Automatically stays silent when audio is muted or AudioContext is unavailable.

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playBellTone(frequency: number, delay = 0, duration = 0.85, gainLevel = 0.06) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const overtoneGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, now);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(frequency * 2.003, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  overtoneGain.gain.setValueAtTime(0.0001, now);
  overtoneGain.gain.exponentialRampToValueAtTime(gainLevel * 0.25, now + 0.01);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);

  osc.connect(gain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  overtone.start(now);
  osc.stop(now + duration + 0.05);
  overtone.stop(now + duration + 0.05);
}

const ORNAMENT_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

export function playGiftOpenChime(enabled: boolean) {
  if (!enabled) return;
  // Bright ascending warm major-9th arpeggio
  [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((freq, i) => {
    playBellTone(freq, i * 0.065, 1.35, 0.055);
  });
}

export function playOrnamentChime(enabled: boolean, index: number) {
  if (!enabled) return;
  const freq = ORNAMENT_NOTES[index % ORNAMENT_NOTES.length];
  playBellTone(freq, 0, 0.9, 0.048);
}

export function playSparkleChime(enabled: boolean) {
  if (!enabled) return;
  const freq = ORNAMENT_NOTES[Math.floor(Math.random() * ORNAMENT_NOTES.length)];
  playBellTone(freq * 1.5, 0, 0.55, 0.025);
}

export function playFinaleBurstChime(enabled: boolean) {
  if (!enabled) return;
  [659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
    playBellTone(freq, i * 0.055, 1.2, 0.04);
  });
}
