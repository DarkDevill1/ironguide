/**
 * Workout History & Interactive Monthly Calendar Heatmap view.
 * Uses O(N) precomputed PR map and debounced search for snappy performance with 500+ workouts.
 */

import { store } from '../state/store.js';
import { getWorkoutStats, formatSetCompact, computeAllWorkoutsPRMap } from '../services/analytics.js';
import { buildWorkoutSummaryText } from '../services/backup.js';
import { formatDateFull, formatDurationHuman, formatVolume, toDateKey } from '../services/units.js';
import { t, getWeekdays, getLanguage, localizeExerciseName } from '../services/i18n.js';
import { icon } from '../components/icons.js';
import { openModal, confirmDialog } from '../components/modal.js';
import { escapeHtml, showToast } from '../components/toast.js';

const historyState = {
  tab: 'list', // 'list' | 'calendar'
  query: '',
  calYear: null,
  calMonth: null,
  selectedDateKey: null,
};

export function renderHistoryView(container, { navigate }) {
  const unit = store.settings.unit || 'kg';
  const now = new Date();
  if (historyState.calYear === null) {
    historyState.calYear = now.getFullYear();
    historyState.calMonth = now.getMonth();
  }

  // Single O(N) PR computation for the entire workout history!
  let prMap = computeAllWorkoutsPRMap(store.workouts, store.exerciseLookup);
  let searchDebounce = null;

  const render = () => {
    prMap = computeAllWorkoutsPRMap(store.workouts, store.exerciseLookup);
    container.innerHTML = `
      <div class="stack-md">
        <div class="segmented" role="tablist" aria-label="History view mode">
          <button type="button" class="segmented-btn ${historyState.tab === 'list' ? 'active' : ''}" role="tab" aria-selected="${historyState.tab === 'list'}" data-hist-tab="list">${t('workoutLogTab', { n: store.workouts.length })}</button>
          <button type="button" class="segmented-btn ${historyState.tab === 'calendar' ? 'active' : ''}" role="tab" aria-selected="${historyState.tab === 'calendar'}" data-hist-tab="calendar">${t('calendarTab')}</button>
        </div>
        <div id="history-body"></div>
      </div>
    `;

    container.querySelectorAll('[data-hist-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        historyState.tab = btn.dataset.histTab;
        render();
      });
    });

    const bodyEl = container.querySelector('#history-body');
    if (historyState.tab === 'calendar') {
      renderCalendarTab(bodyEl);
    } else {
      renderListTab(bodyEl);
    }
  };

  const renderWorkoutCards = (workouts) => {
    if (workouts.length === 0) {
      return `
        <div class="card empty-state">
          <div class="empty-state-icon">${icon('calendar', { size: 24 })}</div>
          <h3>${store.workouts.length === 0 ? t('noWorkoutsYet') : 'No matching workouts'}</h3>
          <p>${store.workouts.length === 0 ? t('noWorkoutsDesc') : 'Try a different search term.'}</p>
          ${store.workouts.length === 0 ? `<button type="button" class="btn btn-primary btn-sm" data-hist-go-home>${t('startAWorkout')}</button>` : ''}
        </div>
      `;
    }

    return workouts
      .map((w) => {
        const stats = w.stats || getWorkoutStats(w);
        const prs = prMap.get(w.id) || [];
        const exSummary = (w.exercises || [])
          .slice(0, 4)
          .map((e) => {
            const done = (e.sets || []).filter((s) => s.completed).length;
            const name = localizeExerciseName(store.getExercise(e.exerciseId), e.name || e.exerciseId);
            return `${done}× ${name}`;
          });
        const extra = Math.max(0, (w.exercises || []).length - 4);

        return `
          <button type="button" class="card card-interactive stack-sm" style="width:100%;text-align:start;" data-open-workout="${escapeHtml(w.id)}">
            <div class="row-between">
              <div class="grow" style="min-width:0;">
                <div style="font-weight:800;font-size:1rem;">${escapeHtml(w.name)}</div>
                <div class="small muted">${formatDateFull(w.startedAt)}</div>
              </div>
              ${prs.length > 0 ? `<span class="badge badge-gold">${icon('trophy', { size: 12 })} ${prs.length} PR</span>` : ''}
            </div>
            <div class="row-wrap">
              <span class="badge">${icon('clock', { size: 12 })} ${formatDurationHuman(stats.durationSeconds)}</span>
              <span class="badge">${formatVolume(stats.totalVolume, unit)}</span>
              <span class="badge">${stats.completedSets === 1 ? t('setCountOne') : t('setsCount', { n: stats.completedSets })}</span>
            </div>
            <div class="small muted" style="line-height:1.45;">
              ${escapeHtml(exSummary.join(' · '))}${extra > 0 ? ` +${extra} more` : ''}
            </div>
          </button>
        `;
      })
      .join('');
  };

  const bindWorkoutCardClicks = (root) => {
    root.querySelectorAll('[data-open-workout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = store.workouts.find((item) => item.id === btn.dataset.openWorkout);
        if (w) openWorkoutDetailModal(w, prMap.get(w.id) || [], { navigate, onChanged: render });
      });
    });
    root.querySelector('[data-hist-go-home]')?.addEventListener('click', () => navigate('home'));
  };

  const renderListTab = (bodyEl) => {
    const q = historyState.query.trim().toLowerCase();
    const filtered = q
      ? store.workouts.filter((w) =>
          [w.name, w.note, ...(w.exercises || []).map((e) => store.getExercise(e.exerciseId)?.name || e.name || '')]
            .join(' ')
            .toLowerCase()
            .includes(q)
        )
      : store.workouts;

    bodyEl.innerHTML = `
      <div class="stack-sm">
        ${
          store.workouts.length > 0
            ? `<div class="search-box">
                ${icon('search', { size: 17 })}
                <input type="search" class="input" id="hist-search" aria-label="${t('searchHistoryPlaceholder')}" placeholder="${t('searchHistoryPlaceholder')}" value="${escapeHtml(historyState.query)}" />
              </div>`
            : ''
        }
        <div class="stack-sm" id="hist-list-cards">${renderWorkoutCards(filtered)}</div>
      </div>
    `;

    bodyEl.querySelector('#hist-search')?.addEventListener('input', (e) => {
      historyState.query = e.target.value;
      if (searchDebounce) clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        const cardsEl = bodyEl.querySelector('#hist-list-cards');
        if (!cardsEl) return;
        const query = historyState.query.trim().toLowerCase();
        const next = query
          ? store.workouts.filter((w) =>
              [w.name, w.note, ...(w.exercises || []).map((ex) => store.getExercise(ex.exerciseId)?.name || ex.name || '')]
                .join(' ')
                .toLowerCase()
                .includes(query)
            )
          : store.workouts;
        cardsEl.innerHTML = renderWorkoutCards(next);
        bindWorkoutCardClicks(cardsEl);
      }, 120);
    });

    bindWorkoutCardClicks(bodyEl);
  };

  const renderCalendarTab = (bodyEl) => {
    const year = historyState.calYear;
    const month = historyState.calMonth;
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;
    const todayKey = toDateKey(Date.now());

    const byDay = new Map();
    for (const w of store.workouts) {
      if (!Number.isFinite(Number(w.startedAt))) continue;
      const k = toDateKey(w.startedAt);
      if (!byDay.has(k)) byDay.set(k, []);
      byDay.get(k).push(w);
    }

    const locale = getLanguage() === 'ar' ? 'ar' : undefined;
    const monthTitle = firstDay.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
    const isCurrentMonth = year === new Date().getFullYear() && month === new Date().getMonth();
    const weekdays = getWeekdays();
    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push('<div></div>');
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const list = byDay.get(key) || [];
      const totalSets = list.reduce((s, w) => s + (w.stats?.completedSets ?? getWorkoutStats(w).completedSets), 0);
      const cls = [
        'cal-day',
        key === todayKey ? 'today' : '',
        list.length > 0 ? 'has-workout' : '',
        totalSets >= 12 || list.length > 1 ? 'has-heavy' : '',
        historyState.selectedDateKey === key ? 'selected' : '',
      ]
        .filter(Boolean)
        .join(' ');
      cells.push(`<button type="button" class="${cls}" data-cal-day="${key}" aria-pressed="${historyState.selectedDateKey === key}" aria-label="${key}, ${list.length} workouts">${day}</button>`);
    }

    const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    const monthWorkouts = [...byDay.entries()]
      .filter(([k]) => k.startsWith(monthPrefix))
      .flatMap(([, arr]) => arr);
    const monthWorkoutCount = monthWorkouts.length;
    const monthVolume = monthWorkouts.reduce((sum, w) => sum + (w.stats?.totalVolume ?? getWorkoutStats(w).totalVolume), 0);
    const monthDuration = monthWorkouts.reduce((sum, w) => sum + (w.stats?.durationSeconds ?? getWorkoutStats(w).durationSeconds), 0);
    const selectedList = historyState.selectedDateKey ? byDay.get(historyState.selectedDateKey) || [] : [];

    bodyEl.innerHTML = `
      <div class="stack-md">
        <div class="stats-strip" aria-label="Monthly totals">
          <div class="stat-tile">
            <div class="stat-value">${monthWorkoutCount}</div>
            <div class="stat-label">${t('workouts')}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-value">${formatVolume(monthVolume, unit)}</div>
            <div class="stat-label">${t('volume')}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-value">${formatDurationHuman(monthDuration)}</div>
            <div class="stat-label">${t('duration')}</div>
          </div>
        </div>

        <div class="card stack-sm">
          <div class="row-between">
            <button type="button" class="icon-btn" id="cal-prev" aria-label="Previous month">${icon('chevronLeft', { size: 18, className: 'icon-dir' })}</button>
            <div style="text-align:center;">
              <div style="font-weight:800;">${escapeHtml(monthTitle)}</div>
              <div class="small muted">
                ${monthWorkoutCount} ${t('workouts')}
                ${!isCurrentMonth ? ` · <button type="button" id="cal-today" style="color:var(--accent);font-weight:700;text-decoration:underline;">${t('todayBtn')}</button>` : ''}
              </div>
            </div>
            <button type="button" class="icon-btn" id="cal-next" aria-label="Next month">${icon('chevronRight', { size: 18, className: 'icon-dir' })}</button>
          </div>

          <div class="calendar-grid">
            ${weekdays.map((d) => `<div class="cal-weekday">${d}</div>`).join('')}
            ${cells.join('')}
          </div>
        </div>

        ${
          historyState.selectedDateKey
            ? `<div class="stack-sm">
                <div class="section-head" style="margin:0;">
                  <h3 class="section-title">Workouts on ${escapeHtml(historyState.selectedDateKey)}</h3>
                </div>
                ${
                  selectedList.length > 0
                    ? renderWorkoutCards(selectedList)
                    : `<div class="card small muted" style="text-align:center;">${t('restDayNote')}</div>`
                }
              </div>`
            : `<div class="small muted" style="text-align:center;">${t('tapDateHint')}</div>`
        }
      </div>
    `;

    bodyEl.querySelector('#cal-prev')?.addEventListener('click', () => {
      historyState.calMonth -= 1;
      if (historyState.calMonth < 0) {
        historyState.calMonth = 11;
        historyState.calYear -= 1;
      }
      renderCalendarTab(bodyEl);
    });
    bodyEl.querySelector('#cal-next')?.addEventListener('click', () => {
      historyState.calMonth += 1;
      if (historyState.calMonth > 11) {
        historyState.calMonth = 0;
        historyState.calYear += 1;
      }
      renderCalendarTab(bodyEl);
    });
    bodyEl.querySelector('#cal-today')?.addEventListener('click', () => {
      const n = new Date();
      historyState.calYear = n.getFullYear();
      historyState.calMonth = n.getMonth();
      historyState.selectedDateKey = toDateKey(n.getTime());
      renderCalendarTab(bodyEl);
    });
    bodyEl.querySelectorAll('[data-cal-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        historyState.selectedDateKey = btn.dataset.calDay;
        renderCalendarTab(bodyEl);
      });
    });

    bindWorkoutCardClicks(bodyEl);
  };

  render();
}

function openWorkoutDetailModal(workout, prs, { navigate, onChanged }) {
  const unit = store.settings.unit || 'kg';
  const stats = workout.stats || getWorkoutStats(workout);

  const exercisesHtml = (workout.exercises || [])
    .map((ex) => {
      const meta = store.getExercise(ex.exerciseId);
      const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
      const setsHtml = (ex.sets || [])
        .map((s, idx) => {
          const label = s.type === 'warmup' ? 'W' : s.type === 'dropset' ? 'D' : s.type === 'failure' ? 'F' : idx + 1;
          return `
            <div class="row-between small" style="padding:4px 0;border-bottom:1px solid var(--border);opacity:${s.completed ? '1' : '0.45'};">
              <span class="mono" style="font-weight:700;width:28px;">${label}</span>
              <span class="grow">${escapeHtml(formatSetCompact(s, trackingType, unit))}${s.rpe ? ` <span class="badge" style="margin-inline-start:4px;">RPE ${escapeHtml(s.rpe)}</span>` : ''}</span>
              <span>${s.completed ? icon('check', { size: 14 }) : 'Skipped'}</span>
            </div>
          `;
        })
        .join('');
      return `
        <div class="card stack-sm" style="padding:12px;">
          <div style="font-weight:800;color:var(--accent);">${escapeHtml(localizeExerciseName(meta, ex.name || ex.exerciseId))}</div>
          ${ex.note ? `<div class="small muted">Note: ${escapeHtml(ex.note)}</div>` : ''}
          <div>${setsHtml}</div>
        </div>
      `;
    })
    .join('');

  openModal({
    title: workout.name,
    bodyHtml: `
      <div class="stack-md">
        <div class="small muted">${formatDateFull(workout.startedAt)}</div>
        ${workout.note ? `<div class="callout callout-info">${escapeHtml(workout.note)}</div>` : ''}
        <div class="stats-strip">
          <div class="stat-tile"><div class="stat-value">${formatDurationHuman(stats.durationSeconds)}</div><div class="stat-label">Duration</div></div>
          <div class="stat-tile"><div class="stat-value">${formatVolume(stats.totalVolume, unit)}</div><div class="stat-label">Volume</div></div>
          <div class="stat-tile"><div class="stat-value">${stats.completedSets}</div><div class="stat-label">${t('setsDone')}</div></div>
        </div>
        ${
          prs.length > 0
            ? `<div class="row-wrap">${prs.map((p) => `<span class="badge badge-gold">${icon('trophy', { size: 12 })} ${escapeHtml(p.exerciseName)}: ${escapeHtml(p.label)}</span>`).join('')}</div>`
            : ''
        }
        <div class="stack-sm">${exercisesHtml}</div>
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary btn-sm" data-wd-copy aria-label="${t('copySummary')}" title="${t('copySummary')}">${icon('copy', { size: 15 })}</button>
      <button type="button" class="btn btn-secondary btn-sm" data-wd-edit>${icon('edit', { size: 15 })} ${t('edit')}</button>
      <button type="button" class="btn btn-secondary btn-sm" data-wd-save-rt>${t('routineBtn')}</button>
      <button type="button" class="btn btn-primary btn-sm grow" data-wd-repeat>${icon('play', { size: 15 })} ${t('repeat')}</button>
      <button type="button" class="btn btn-danger btn-sm" data-wd-del aria-label="${t('delete')}">${icon('trash', { size: 15 })}</button>
    `,
    onMount({ footerEl, close }) {
      footerEl.querySelector('[data-wd-copy]')?.addEventListener('click', async () => {
        const text = buildWorkoutSummaryText(workout, store.exerciseLookup, prs, unit);
        try {
          await navigator.clipboard.writeText(text);
          showToast(t('summaryCopied'), { type: 'success' });
        } catch {
          showToast('Could not access clipboard.', { type: 'error' });
        }
      });

      footerEl.querySelector('[data-wd-edit]')?.addEventListener('click', () => {
        close();
        navigate('workout', { editWorkoutId: workout.id });
      });

      footerEl.querySelector('[data-wd-save-rt]')?.addEventListener('click', async () => {
        await store.saveRoutine({
          name: workout.name,
          notes: 'Created from past workout',
          exercises: (workout.exercises || []).map((ex) => ({
            exerciseId: ex.exerciseId,
            name: localizeExerciseName(store.getExercise(ex.exerciseId), ex.name || ex.exerciseId),
            trackingType: store.getExercise(ex.exerciseId)?.trackingType || ex.trackingType || 'weight_reps',
            sets: Math.max(1, (ex.sets || []).length),
            targetReps: ex.targetReps || '',
            restSeconds: ex.restSeconds || 90,
            supersetGroup: ex.supersetGroup || null,
            note: ex.note || '',
          })),
        });
        showToast(`Saved "${workout.name}" to My Routines`, { type: 'success' });
      });

      footerEl.querySelector('[data-wd-repeat]')?.addEventListener('click', async () => {
        if (store.activeWorkout) {
          const ok = await confirmDialog({
            title: 'Replace Active Workout?',
            message: `You currently have "${store.activeWorkout.name}" in progress. Starting this workout will replace it.`,
            confirmLabel: 'Replace & Start',
            cancelLabel: 'Keep Current',
            danger: true,
          });
          if (!ok) return;
        }
        close();
        await store.repeatPastWorkout(workout);
        navigate('workout');
      });

      footerEl.querySelector('[data-wd-del]')?.addEventListener('click', async () => {
        const ok = await confirmDialog({
          title: 'Delete Workout?',
          message: `Permanently delete "${workout.name}" from ${formatDateFull(workout.startedAt)}?`,
          confirmLabel: 'Delete',
          danger: true,
        });
        if (ok) {
          await store.deleteWorkout(workout.id);
          showToast('Workout deleted');
          close();
          onChanged();
        }
      });
    },
  });
}
