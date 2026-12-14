/**
 * Live Hold / Plank / Stretch Stopwatch & Countdown Timer Modal.
 * Updates clock and log button label text in-place (zero innerHTML churn on ticks).
 */

import { formatDuration } from '../services/units.js';
import { restTimer } from '../services/timer.js';
import { openModal } from './modal.js';
import { icon } from './icons.js';

export function openStopwatchModal({ exerciseName = 'Timed Exercise', targetSeconds = 45, onLogSeconds = null } = {}) {
  let running = false;
  let startTs = null;
  let accumulatedMs = 0;
  let intervalId = null;
  let targetChimed = false;
  let goalSec = Math.max(0, Number(targetSeconds) || 0);
  let lastShownSec = -1;

  const getElapsedMs = () => accumulatedMs + (running && startTs ? Date.now() - startTs : 0);

  const stopTicker = () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  openModal({
    title: `Hold Timer — ${exerciseName}`,
    bodyHtml: `
      <div class="stack-md" style="text-align:center;">
        <div class="card" style="padding:24px 16px;background:var(--bg-surface-2);">
          <div class="mono" id="sw-clock" style="font-size:2.8rem;font-weight:900;color:var(--accent);line-height:1.1;">0:00</div>
          <div class="small muted" id="sw-sub" style="margin-top:6px;">
            ${goalSec > 0 ? `Target: ${formatDuration(goalSec)}` : 'Stopwatch mode — tap Start when ready'}
          </div>
        </div>

        <div class="row-wrap" style="justify-content:center;">
          ${[20, 30, 45, 60, 90, 120]
            .map(
              (s) =>
                `<button type="button" class="chip ${s === goalSec ? 'active' : ''}" aria-pressed="${s === goalSec}" data-sw-goal="${s}">${formatDuration(s)}</button>`
            )
            .join('')}
        </div>

        <div class="row">
          <button type="button" class="btn btn-secondary grow" id="sw-reset">Reset</button>
          <button type="button" class="btn btn-primary grow" id="sw-toggle">${icon('play', { size: 17 })} Start</button>
        </div>
      </div>
    `,
    footerHtml: onLogSeconds
      ? `<button type="button" class="btn btn-soft btn-block" id="sw-log" disabled>${icon('check', { size: 17 })} <span id="sw-log-label">Log Time to Next Set</span></button>`
      : `<button type="button" class="btn btn-primary btn-block" data-sw-done>Done</button>`,
    onMount({ bodyEl, footerEl, close }) {
      const clockEl = bodyEl.querySelector('#sw-clock');
      const subEl = bodyEl.querySelector('#sw-sub');
      const toggleBtn = bodyEl.querySelector('#sw-toggle');
      const logBtn = footerEl.querySelector('#sw-log');
      const logLabelEl = footerEl.querySelector('#sw-log-label');

      const renderTick = () => {
        const ms = getElapsedMs();
        const sec = Math.floor(ms / 1000);
        const tenths = Math.floor((ms % 1000) / 100);
        clockEl.textContent = `${formatDuration(sec)}.${tenths}`;
        if (logBtn && sec !== lastShownSec) {
          lastShownSec = sec;
          logBtn.disabled = sec < 1;
          if (logLabelEl) {
            logLabelEl.textContent = sec >= 1 ? `Log ${formatDuration(sec)} to Next Set` : 'Log Time to Next Set';
          }
        }
        if (goalSec > 0 && sec >= goalSec && !targetChimed) {
          targetChimed = true;
          restTimer.testAlert();
          subEl.textContent = `Target ${formatDuration(goalSec)} reached! Keep going or tap Log.`;
          subEl.style.color = 'var(--accent)';
        }
      };

      const setRunning = (next) => {
        if (next === running) return;
        if (next) {
          restTimer.unlockAudio();
          running = true;
          startTs = Date.now();
          toggleBtn.innerHTML = `${icon('pause', { size: 17 })} Pause`;
          intervalId = setInterval(renderTick, 100);
        } else {
          accumulatedMs = getElapsedMs();
          running = false;
          startTs = null;
          stopTicker();
          toggleBtn.innerHTML = `${icon('play', { size: 17 })} Resume`;
          renderTick();
        }
      };

      toggleBtn.addEventListener('click', () => setRunning(!running));

      bodyEl.querySelector('#sw-reset')?.addEventListener('click', () => {
        setRunning(false);
        accumulatedMs = 0;
        targetChimed = false;
        lastShownSec = -1;
        clockEl.textContent = '0:00';
        subEl.style.color = '';
        subEl.textContent = goalSec > 0 ? `Target: ${formatDuration(goalSec)}` : 'Stopwatch mode — tap Start when ready';
        toggleBtn.innerHTML = `${icon('play', { size: 17 })} Start`;
        if (logBtn) logBtn.disabled = true;
        if (logLabelEl) logLabelEl.textContent = 'Log Time to Next Set';
      });

      bodyEl.querySelectorAll('[data-sw-goal]').forEach((chip) => {
        chip.addEventListener('click', () => {
          goalSec = Number(chip.dataset.swGoal);
          targetChimed = false;
          bodyEl.querySelectorAll('[data-sw-goal]').forEach((c) => {
            const act = c === chip;
            c.classList.toggle('active', act);
            c.setAttribute('aria-pressed', String(act));
          });
          subEl.style.color = '';
          subEl.textContent = `Target: ${formatDuration(goalSec)}`;
        });
      });

      logBtn?.addEventListener('click', () => {
        const finalSec = Math.max(1, Math.round(getElapsedMs() / 1000));
        setRunning(false);
        close();
        onLogSeconds(finalSec);
      });

      footerEl.querySelector('[data-sw-done]')?.addEventListener('click', close);
    },
    onClose() {
      stopTicker();
    },
  });
}
