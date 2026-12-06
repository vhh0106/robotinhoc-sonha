class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmPlaying = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  tone(freq, duration = 0.12, type = 'sine', volume = 0.14, slideTo = null, delay = 0) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
      }
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  // Cheerful Roblox/Marimba adventure BGM loop (toggleable by student/teacher)
  startBgm() {
    if (this.bgmPlaying) return;
    this.init();
    this.bgmPlaying = true;
    const melody = [
      523.25, 0, 659.25, 783.99, 1046.5, 0, 783.99, 659.25,
      587.33, 0, 783.99, 987.77, 783.99, 0, 587.33, 0,
      659.25, 0, 880.0, 1046.5, 880.0, 0, 659.25, 523.25,
      698.46, 0, 880.0, 783.99, 659.25, 587.33, 523.25, 0,
    ];
    const bass = [261.63, 196.0, 220.0, 174.61];

    const playStep = () => {
      if (!this.bgmPlaying) return;
      if (!this.muted) {
        const s = this.bgmStep % melody.length;
        const note = melody[s];
        if (note > 0) {
          this.tone(note, 0.22, 'triangle', 0.045);
        }
        if (s % 4 === 0) {
          const bar = Math.floor(s / 8) % bass.length;
          this.tone(bass[bar], 0.34, 'sine', 0.035);
        }
      }
      this.bgmStep += 1;
    };

    playStep();
    this.bgmTimer = setInterval(playStep, 250);
  }

  stopBgm() {
    this.bgmPlaying = false;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  toggleBgm() {
    if (this.bgmPlaying) {
      this.stopBgm();
      return false;
    }
    this.startBgm();
    return true;
  }

  jump() {
    this.tone(240, 0.16, 'triangle', 0.15, 580);
  }

  coin() {
    this.tone(987, 0.08, 'sine', 0.13);
    this.tone(1318, 0.16, 'sine', 0.14, null, 0.07);
  }

  click() {
    this.tone(520, 0.05, 'triangle', 0.08, 680);
  }

  attack() {
    this.tone(680, 0.11, 'sawtooth', 0.12, 180);
    this.tone(920, 0.14, 'square', 0.09, 1400, 0.05);
  }

  correct() {
    this.tone(523.25, 0.11, 'triangle', 0.15, null, 0);
    this.tone(659.25, 0.11, 'triangle', 0.15, null, 0.09);
    this.tone(783.99, 0.18, 'triangle', 0.17, null, 0.18);
  }

  wrong() {
    this.tone(220, 0.18, 'sawtooth', 0.13, 150, 0);
    this.tone(160, 0.24, 'sawtooth', 0.12, 110, 0.15);
  }

  monsterDefeat() {
    this.tone(440, 0.1, 'square', 0.11, null, 0);
    this.tone(554.37, 0.1, 'square', 0.11, null, 0.09);
    this.tone(659.25, 0.12, 'square', 0.12, null, 0.18);
    this.tone(880, 0.28, 'triangle', 0.16, null, 0.28);
  }

  levelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => this.tone(n, 0.18, 'triangle', 0.15, null, i * 0.09));
  }

  victory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.12, 0.24, 0.36, 0.54, 0.66];
    notes.forEach((n, i) => {
      this.tone(n, i === notes.length - 1 ? 0.45 : 0.14, 'triangle', 0.16, null, times[i]);
    });
  }
}

export const sound = new SoundEngine();
