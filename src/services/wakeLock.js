/**
 * Screen Wake Lock helper so Android phones stay awake during active workouts.
 * Gracefully no-ops on browsers without Screen Wake Lock API support.
 */

class WakeLockManager {
  constructor() {
    this.sentinel = null;
    this.desired = false;
    this._acquiring = false;

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.desired) {
          this.acquire();
        }
      });
    }
  }

  isSupported() {
    return typeof navigator !== 'undefined' && 'wakeLock' in navigator && typeof navigator.wakeLock?.request === 'function';
  }

  async setActive(active) {
    this.desired = Boolean(active);
    if (this.desired) {
      await this.acquire();
    } else {
      await this.release();
    }
  }

  async acquire() {
    if (!this.isSupported() || this.sentinel || this._acquiring) return;
    this._acquiring = true;
    try {
      const sentinel = await navigator.wakeLock.request('screen');
      if (!this.desired) {
        await sentinel.release().catch(() => {});
        return;
      }
      this.sentinel = sentinel;
      this.sentinel.addEventListener('release', () => {
        if (this.sentinel === sentinel) this.sentinel = null;
      });
    } catch {
      this.sentinel = null;
    } finally {
      this._acquiring = false;
    }
  }

  async release() {
    this.desired = false;
    if (!this.sentinel) return;
    try {
      await this.sentinel.release();
    } catch {
      // Ignore release errors
    } finally {
      this.sentinel = null;
    }
  }
}

export const wakeLock = new WakeLockManager();
