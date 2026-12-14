/**
 * Wall-clock accurate Rest Timer with Web Audio API chime and Vibration API.
 * Uses Date.now() deadlines so Android screen lock / backgrounding never loses time.
 */

class RestTimerService {
  constructor() {
    this.endTime = null;
    this.totalDuration = 0;
    this.remainingMs = 0;
    this.paused = false;
    this.exerciseId = null;
    this.exerciseName = '';
    this.intervalId = null;
    this.listeners = new Set();
    this.soundEnabled = true;
    this.vibrateEnabled = true;
    this.audioCtx = null;

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.endTime && !this.paused) {
          if (this.getRemainingMs() <= 0) this._complete();
          else this._emit();
        }
      });
    }
  }

  configure({ soundEnabled, vibrateEnabled }) {
    if (typeof soundEnabled === 'boolean') this.soundEnabled = soundEnabled;
    if (typeof vibrateEnabled === 'boolean') this.vibrateEnabled = vibrateEnabled;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }

  getState() {
    const remainingSec = Math.max(0, Math.ceil(this.getRemainingMs() / 1000));
    return {
      active: this.endTime !== null || (this.paused && this.remainingMs > 0),
      paused: this.paused,
      remainingSeconds: remainingSec,
      totalSeconds: this.totalDuration,
      progress: this.totalDuration > 0 ? Math.min(1, Math.max(0, 1 - this.getRemainingMs() / (this.totalDuration * 1000))) : 0,
      exerciseId: this.exerciseId,
      exerciseName: this.exerciseName,
    };
  }

  getRemainingMs() {
    if (this.paused) return Math.max(0, this.remainingMs);
    if (!this.endTime) return 0;
    return Math.max(0, this.endTime - Date.now());
  }

  /**
   * Unlock AudioContext on first user gesture (required by mobile browsers).
   */
  unlockAudio() {
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!this.audioCtx) {
        this.audioCtx = new AudioContextCtor();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
    } catch {
      // Ignore audio errors on restricted environments
    }
  }

  start(seconds, { exerciseId = null, exerciseName = '' } = {}) {
    const sec = Math.max(5, Math.round(Number(seconds) || 60));
    this.unlockAudio();
    this.totalDuration = sec;
    this.remainingMs = sec * 1000;
    this.endTime = Date.now() + this.remainingMs;
    this.paused = false;
    this.exerciseId = exerciseId;
    this.exerciseName = exerciseName;
    this._startTicker();
    this._emit();
  }

  adjust(deltaSeconds) {
    if (!this.getState().active) return;
    const deltaMs = deltaSeconds * 1000;
    if (this.paused) {
      this.remainingMs = Math.max(5000, this.remainingMs + deltaMs);
      this.totalDuration = Math.max(this.totalDuration, Math.ceil(this.remainingMs / 1000));
    } else {
      const nextRem = Math.max(5000, this.getRemainingMs() + deltaMs);
      this.endTime = Date.now() + nextRem;
      this.totalDuration = Math.max(this.totalDuration, Math.ceil(nextRem / 1000));
    }
    this._emit();
  }

  togglePause() {
    if (!this.getState().active) return;
    if (this.paused) {
      this.endTime = Date.now() + this.remainingMs;
      this.paused = false;
      this._startTicker();
    } else {
      this.remainingMs = this.getRemainingMs();
      this.endTime = null;
      this.paused = true;
      this._stopTicker();
    }
    this._emit();
  }

  stop() {
    this._stopTicker();
    this.endTime = null;
    this.remainingMs = 0;
    this.totalDuration = 0;
    this.paused = false;
    this.exerciseId = null;
    this.exerciseName = '';
    this._emit();
  }

  _startTicker() {
    this._stopTicker();
    this.intervalId = setInterval(() => {
      const rem = this.getRemainingMs();
      if (rem <= 0) {
        this._complete();
      } else {
        this._emit();
      }
    }, 250);
  }

  _stopTicker() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  _complete() {
    const finishedName = this.exerciseName;
    this._stopTicker();
    this.endTime = null;
    this.remainingMs = 0;
    this.totalDuration = 0;
    this.paused = false;
    this.exerciseId = null;
    this.exerciseName = '';
    this._playChime();
    this._vibrate();
    this._emit({ completed: true, finishedName });
  }

  async _playChime() {
    if (!this.soundEnabled) return;
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!this.audioCtx) this.audioCtx = new AudioContextCtor();
      if (this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }
      const ctx = this.audioCtx;
      const now = ctx.currentTime;
      const notes = [659.25, 880, 1046.5]; // E5 -> A5 -> C6 pleasant athletic chime
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.22, now + idx * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.36);
      });
    } catch {
      // Audio unavailable
    }
  }

  _vibrate() {
    if (!this.vibrateEnabled) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate([220, 100, 220, 100, 320]);
      }
    } catch {
      // Vibration unsupported
    }
  }

  testAlert() {
    this.unlockAudio();
    this._playChime();
    this._vibrate();
  }

  _emit(extra = {}) {
    const state = { ...this.getState(), ...extra };
    for (const fn of this.listeners) {
      try {
        fn(state);
      } catch (err) {
        console.error('RestTimer listener error:', err);
      }
    }
  }
}

export const restTimer = new RestTimerService();
