import { CHRISTMAS_CONFIG } from '../config';

/**
 * Bộ máy âm thanh Giáng Sinh:
 * - Phát trực tiếp file nhạc đính kèm (/assets/aistudio/christmas_7ddd6477.mp3) ngay khi phá băng xong.
 * - Mở khóa Web Audio / HTMLAudioElement ngay từ lần chạm đầu tiên để trình duyệt điện thoại không chặn phát nhạc.
 * - Kèm âm thanh băng nứt và băng vỡ pha lê sắc nét.
 */

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class ChristmasAudioEngine {
  private ctx: AudioContext | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private musicStarted = false;
  private fadeTimer: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private ensureAudioEl(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioEl && CHRISTMAS_CONFIG.musicUrl) {
      const el = new Audio(CHRISTMAS_CONFIG.musicUrl);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      this.audioEl = el;
    }
    return this.audioEl;
  }

  /** Gọi ở lần chạm đầu tiên lên khối băng để chuẩn bị sẵn audio mà chưa phát tiếng nhạc */
  public unlock() {
    this.ensureContext();
    const el = this.ensureAudioEl();
    if (el && !this.musicStarted) {
      el.load();
    }
  }

  /** Gọi ngay ở cú chạm phá vỡ băng cuối cùng để phát bài nhạc nền xuyên suốt video */
  public startMusic() {
    const el = this.ensureAudioEl();
    if (!el) return;

    const targetVol = Math.max(0, Math.min(1, CHRISTMAS_CONFIG.musicVolume));

    if (!this.musicStarted) {
      el.currentTime = 0;
      el.volume = 0.02;
    }

    el.play()
      .then(() => {
        this.musicStarted = true;
        this.fadeTo(targetVol);
      })
      .catch(() => {
        // Trường hợp trình duyệt chặn tạm thời, sẽ thử phát lại ở tương tác tiếp theo nếu có
      });
  }

  private fadeTo(target: number) {
    if (this.fadeTimer !== null) {
      window.clearTimeout(this.fadeTimer);
      this.fadeTimer = null;
    }
    const step = () => {
      if (!this.audioEl) return;
      const diff = target - this.audioEl.volume;
      if (Math.abs(diff) < 0.02) {
        this.audioEl.volume = target;
        return;
      }
      this.audioEl.volume = Math.max(0, Math.min(1, this.audioEl.volume + diff * 0.16));
      this.fadeTimer = window.setTimeout(step, 55);
    };
    step();
  }

  private sfxChime(notes: number[], spacing = 0.08, vol = 0.075) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    notes.forEach((midi, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(midi), now + idx * spacing);
      g.gain.setValueAtTime(0.0001, now + idx * spacing);
      g.gain.linearRampToValueAtTime(vol, now + idx * spacing + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * spacing + 0.62);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + idx * spacing);
      osc.stop(now + idx * spacing + 0.68);
    });
  }

  public playIceCrack(progress = 0.5) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufLen = Math.floor(ctx.sampleRate * 0.085);
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 2.8);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2200 + progress * 2400, now);
    bp.Q.setValueAtTime(3.2, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.15 + progress * 0.08, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.082);

    noise.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    noise.start(now);

    const baseMidi = 82 + Math.floor(progress * 10);
    this.sfxChime([baseMidi, baseMidi + 7], 0.018, 0.052);
  }

  public playIceShatter() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufLen = Math.floor(ctx.sampleRate * 0.34);
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const env = Math.pow(1 - i / bufLen, 1.9);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1600, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.33);

    noise.connect(hp);
    hp.connect(g);
    g.connect(ctx.destination);
    noise.start(now);

    this.sfxChime([89, 93, 96, 100, 103, 98], 0.032, 0.055);
  }

  public playGiftOpen() {
    this.sfxChime([72, 76, 79, 84, 88], 0.065, 0.048);
  }

  public playPop() {
    this.sfxChime([79, 86], 0.038, 0.035);
  }

  public playSparkle() {
    this.sfxChime([84, 91, 96], 0.05, 0.032);
  }
}

export const christmasAudio = new ChristmasAudioEngine();
