/**
 * Floating persistent Rest Timer bar visible across all views.
 * Mounts DOM once and updates clock/progress in-place so mobile taps & focus never drop!
 */

import { restTimer } from '../services/timer.js';
import { formatDuration } from '../services/units.js';
import { t, getLanguage } from '../services/i18n.js';
import { store } from '../state/store.js';
import { icon } from './icons.js';
import { showToast } from './toast.js';
import { openModal } from './modal.js';

let initialized = false;

export function initRestTimerBar() {
  if (initialized) return;
  initialized = true;

  const root = document.getElementById('rest-timer-root');
  if (!root) return;

  let mounted = false;
  let lastPaused = null;
  let lastExerciseName = null;
  let lastTotalSeconds = 90;
  let lastLang = getLanguage();

  const refreshLabelsForLang = () => {
    const lang = getLanguage();
    if (lang === lastLang) return;
    lastLang = lang;
    if (!mounted) return;
    const statusEl = root.querySelector('[data-timer-status]');
    if (statusEl) statusEl.textContent = lastPaused ? t('restPaused') : t('restTimer');
    const skipBtn = root.querySelector('[data-timer-skip]');
    if (skipBtn) {
      skipBtn.textContent = t('skip');
      skipBtn.setAttribute('aria-label', t('skip'));
    }
  };

  store.subscribe((topic) => {
    if (topic === 'settings') refreshLabelsForLang();
  });

  restTimer.subscribe((state) => {
    if (state.completed) {
      showToast(
        state.finishedName ? `Rest finished — time for your next set of ${state.finishedName}!` : 'Rest finished — ready for your next set!',
        { type: 'success', duration: 4000 }
      );
    }

    if (!state.active) {
      if (mounted) {
        root.innerHTML = '';
        mounted = false;
        lastPaused = null;
        lastExerciseName = null;
      }
      return;
    }

    lastTotalSeconds = state.totalSeconds || 90;
    const pct = Math.round((state.progress || 0) * 100);
    const clockText = formatDuration(state.remainingSeconds);

    if (!mounted) {
      mounted = true;
      lastLang = getLanguage();
      root.innerHTML = `
        <div class="rest-timer-bar" role="region" aria-label="Rest timer">
          <div class="row-between">
            <div class="row" style="min-width:0;">
              <button type="button" class="rest-timer-clock" data-timer-custom aria-label="Change rest duration">${clockText}</button>
              <div style="min-width:0;">
                <div class="small" data-timer-status style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>
                <div class="muted" data-timer-ex style="font-size:0.74rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>
              </div>
            </div>
            <div class="row" style="gap:4px;">
              <button type="button" class="btn btn-xs btn-secondary mono" data-timer-delta="-15" aria-label="Subtract 15 seconds">-15s</button>
              <button type="button" class="btn btn-xs btn-secondary mono" data-timer-delta="15" aria-label="Add 15 seconds">+15s</button>
              <button type="button" class="icon-btn" data-timer-pause aria-label="Pause timer"></button>
              <button type="button" class="btn btn-xs btn-soft" data-timer-skip aria-label="${t('skip')}">${t('skip')}</button>
            </div>
          </div>
          <div class="rest-timer-progress" data-timer-bar style="width:${pct}%"></div>
        </div>
      `;

      root.querySelectorAll('[data-timer-delta]').forEach((btn) => {
        btn.addEventListener('click', () => restTimer.adjust(Number(btn.dataset.timerDelta)));
      });
      root.querySelector('[data-timer-pause]')?.addEventListener('click', () => restTimer.togglePause());
      root.querySelector('[data-timer-skip]')?.addEventListener('click', () => restTimer.stop());
      root.querySelector('[data-timer-custom]')?.addEventListener('click', () => {
        const cur = restTimer.getState();
        openRestPresetModal({
          currentSeconds: lastTotalSeconds,
          onSelect(sec) {
            restTimer.start(sec, { exerciseId: cur.exerciseId, exerciseName: cur.exerciseName });
          },
        });
      });
    }

    // In-place updates (no innerHTML replacement!)
    const clockEl = root.querySelector('[data-timer-custom]');
    if (clockEl && clockEl.textContent !== clockText) {
      clockEl.textContent = clockText;
    }

    const barEl = root.querySelector('[data-timer-bar]');
    if (barEl) barEl.style.width = `${pct}%`;

    if (lastPaused !== state.paused) {
      lastPaused = state.paused;
      const statusEl = root.querySelector('[data-timer-status]');
      if (statusEl) statusEl.textContent = state.paused ? t('restPaused') : t('restTimer');
      const pauseBtn = root.querySelector('[data-timer-pause]');
      if (pauseBtn) {
        pauseBtn.innerHTML = icon(state.paused ? 'play' : 'pause', { size: 17 });
        pauseBtn.setAttribute('aria-label', state.paused ? 'Resume timer' : 'Pause timer');
      }
    }

    if (lastExerciseName !== state.exerciseName) {
      lastExerciseName = state.exerciseName;
      const exEl = root.querySelector('[data-timer-ex]');
      if (exEl) {
        exEl.textContent = state.exerciseName || '';
        exEl.style.display = state.exerciseName ? '' : 'none';
      }
    }
  });
}

export function openRestPresetModal({ currentSeconds = 90, title = 'Set Rest Timer', onSelect = null } = {}) {
  const presets = [30, 45, 60, 90, 120, 150, 180, 240, 300];
  openModal({
    title,
    bodyHtml: `
      <div class="stack-md">
        <p class="muted small" style="margin:0;">Pick a preset or enter a custom rest duration in seconds.</p>
        <div class="row-wrap">
          ${presets
            .map(
              (sec) =>
                `<button type="button" class="btn btn-sm ${sec === currentSeconds ? 'btn-primary' : 'btn-secondary'}" data-preset="${sec}">${formatDuration(sec)}</button>`
            )
            .join('')}
        </div>
        <div class="row" style="margin-top:4px;">
          <input type="number" min="5" max="600" step="5" value="${currentSeconds}" class="input grow" id="custom-rest-input" aria-label="Custom rest seconds" />
          <button type="button" class="btn btn-primary" id="apply-custom-rest">${t('apply')}</button>
        </div>
      </div>
    `,
    onMount({ bodyEl, close }) {
      const choose = (sec) => {
        const clamped = Math.max(5, Math.min(600, Math.round(Number(sec) || 60)));
        if (onSelect) {
          onSelect(clamped);
        } else {
          restTimer.start(clamped);
        }
        close();
      };
      bodyEl.querySelectorAll('[data-preset]').forEach((b) => {
        b.addEventListener('click', () => choose(Number(b.dataset.preset)));
      });
      bodyEl.querySelector('#apply-custom-rest')?.addEventListener('click', () => {
        const val = bodyEl.querySelector('#custom-rest-input')?.value;
        choose(val);
      });
    },
  });
}
