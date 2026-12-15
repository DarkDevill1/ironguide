/**
 * Progress & Analytics view:
 * 1. Charts (Weekly Summary + 8-week bar chart + Dynamic Exercise Progression + Muscle Balance)
 * 2. Recovery (Interactive SVG Body Muscle Recovery Heatmap + Readiness Bars + Smart Recommendation)
 * 3. Records (Personal Records board supporting weight, 1RM, volume, reps, time, distance, & least assistance)
 * 4. Body Measurements tracker (local timezone dates, strict validation, trend chart & deltas)
 */

import { store } from '../state/store.js';
import { BODY_MEASUREMENT_FIELDS, MUSCLE_MAP } from '../data/taxonomy.js';
import {
  computeAllPersonalRecords,
  getExerciseProgression,
  getWeeklyTrend,
  getMuscleDistribution,
  getMuscleRecovery,
  getWeeklySummary,
} from '../services/analytics.js';
import {
  kgToDisplay,
  displayToKg,
  kmToDisplay,
  kmToShortDisplay,
  cmToDisplay,
  displayToCm,
  weightLabel,
  distanceLabel,
  shortDistanceLabel,
  lengthLabel,
  formatWeight,
  formatVolume,
  formatDuration,
  formatDurationHuman,
  formatDistance,
  formatShortDistance,
  formatDateShort,
  formatNumber,
  roundTo,
  toDateKey,
} from '../services/units.js';
import { renderLineChartSVG, renderBarChartSVG } from '../components/charts.js';
import { t, localizeMuscle, localizeRecoveryGroup, localizeExerciseName } from '../services/i18n.js';
import { openModal, confirmDialog } from '../components/modal.js';
import { openExerciseDetail } from '../components/exerciseDetail.js';
import { icon } from '../components/icons.js';
import { escapeHtml, showToast } from '../components/toast.js';

const progressState = {
  tab: 'charts', // 'charts' | 'recovery' | 'prs' | 'body'
  weeklyMetric: 'workouts', // 'workouts' | 'volume'
  muscleWindowDays: 7, // 7 | 30
  selectedExerciseId: null,
  exerciseMetric: '1rm',
  prQuery: '',
  bodyField: 'weight',
};

function getMetricsForTrackingType(trackingType) {
  switch (trackingType) {
    case 'time':
      return [['duration', 'Best Duration (s)']];
    case 'distance_time':
      return [
        ['distance', 'Total Distance'],
        ['duration', 'Best Duration (s)'],
      ];
    case 'weight_distance':
      return [
        ['maxWeight', 'Max Weight'],
        ['distance', 'Total Distance'],
      ];
    case 'reps_only':
      return [['maxReps', 'Max Reps']];
    case 'assisted_bodyweight':
      return [
        ['minAssistance', 'Least Assistance'],
        ['maxReps', 'Max Reps'],
      ];
    case 'bodyweight_reps':
      return [
        ['maxReps', 'Max Reps'],
        ['maxWeight', 'Added Weight'],
        ['1rm', 'Est. 1RM'],
      ];
    default:
      return [
        ['1rm', 'Est. 1RM'],
        ['maxWeight', 'Max Weight'],
        ['volume', 'Session Volume'],
        ['maxReps', 'Max Reps'],
      ];
  }
}

export function renderProgressView(container) {
  const unit = store.settings.unit || 'kg';

  const render = () => {
    container.innerHTML = `
      <div class="stack-md">
        <div class="segmented" role="tablist" aria-label="Progress sections">
          <button type="button" class="segmented-btn ${progressState.tab === 'charts' ? 'active' : ''}" role="tab" aria-selected="${progressState.tab === 'charts'}" data-prog-tab="charts">${t('chartsTab')}</button>
          <button type="button" class="segmented-btn ${progressState.tab === 'recovery' ? 'active' : ''}" role="tab" aria-selected="${progressState.tab === 'recovery'}" data-prog-tab="recovery">${t('recoveryTab')}</button>
          <button type="button" class="segmented-btn ${progressState.tab === 'prs' ? 'active' : ''}" role="tab" aria-selected="${progressState.tab === 'prs'}" data-prog-tab="prs">${t('recordsTab')}</button>
          <button type="button" class="segmented-btn ${progressState.tab === 'body' ? 'active' : ''}" role="tab" aria-selected="${progressState.tab === 'body'}" data-prog-tab="body">${t('bodyTab')}</button>
        </div>
        <div id="progress-body"></div>
      </div>
    `;

    container.querySelectorAll('[data-prog-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        progressState.tab = btn.dataset.progTab;
        render();
      });
    });

    const bodyEl = container.querySelector('#progress-body');
    if (progressState.tab === 'recovery') renderRecoveryTab(bodyEl);
    else if (progressState.tab === 'prs') renderPRsTab(bodyEl, unit);
    else if (progressState.tab === 'body') renderBodyTab(bodyEl, unit, render);
    else renderChartsTab(bodyEl, unit);
  };

  render();
}

function renderChartsTab(bodyEl, unit) {
  const summary = getWeeklySummary(store.workouts, store.exerciseLookup, store.settings.weeklyGoal || 3);
  const weekly = getWeeklyTrend(store.workouts, 8);
  const weeklyItems = weekly.map((w) => ({
    label: w.label,
    value: progressState.weeklyMetric === 'volume' ? Math.round(Number(kgToDisplay(w.volume, unit)) || 0) : w.workouts,
  }));

  // Logged exercises for progression picker (preserving snapshot names for deleted custom exercises)
  const loggedMap = new Map();
  for (const w of store.workouts) {
    for (const ex of w.exercises || []) {
      if ((ex.sets || []).some((s) => s.completed && s.type !== 'warmup')) {
        if (!loggedMap.has(ex.exerciseId)) {
          const meta = store.getExercise(ex.exerciseId);
          loggedMap.set(ex.exerciseId, {
            id: ex.exerciseId,
            name: localizeExerciseName(meta, ex.name || ex.exerciseId),
            trackingType: meta?.trackingType || ex.trackingType || 'weight_reps',
          });
        }
      }
    }
  }
  const loggedExercises = [...loggedMap.values()].sort((a, b) => a.name.localeCompare(b.name));

  if (!progressState.selectedExerciseId || !loggedMap.has(progressState.selectedExerciseId)) {
    progressState.selectedExerciseId = loggedExercises[0]?.id || null;
  }

  const selectedEx = progressState.selectedExerciseId ? loggedMap.get(progressState.selectedExerciseId) : null;
  const availableMetrics = selectedEx ? getMetricsForTrackingType(selectedEx.trackingType) : [];
  if (availableMetrics.length > 0 && !availableMetrics.some(([k]) => k === progressState.exerciseMetric)) {
    progressState.exerciseMetric = availableMetrics[0][0];
  }

  let progressionHtml = '<p class="muted small" style="margin:0;">Complete a workout to track your progression curves here.</p>';
  if (selectedEx) {
    const rawPts = getExerciseProgression(store.workouts, selectedEx.id, progressState.exerciseMetric);
    const displayPts = rawPts.map((p) => {
      let val = p.value;
      if (['1rm', 'maxWeight', 'volume', 'minAssistance'].includes(progressState.exerciseMetric)) {
        val = Number(kgToDisplay(val, unit)) || 0;
      } else if (progressState.exerciseMetric === 'distance') {
        val =
          selectedEx.trackingType === 'weight_distance'
            ? Number(kmToShortDisplay(val, unit)) || 0
            : Number(kmToDisplay(val, unit)) || 0;
      }
      return { date: p.date, value: val };
    });
    const unitLbl =
      progressState.exerciseMetric === 'maxReps'
        ? 'reps'
        : progressState.exerciseMetric === 'duration'
        ? 's'
        : progressState.exerciseMetric === 'distance'
        ? selectedEx.trackingType === 'weight_distance'
          ? shortDistanceLabel(unit)
          : distanceLabel(unit)
        : weightLabel(unit);
    progressionHtml = renderLineChartSVG(displayPts, { unitLabel: unitLbl });
  }

  const muscles = getMuscleDistribution(store.workouts, store.exerciseLookup, progressState.muscleWindowDays).slice(0, 8);
  const maxMuscleSets = Math.max(1, ...muscles.map((m) => m.sets));

  bodyEl.innerHTML = `
    <div class="stack-md">
      <div class="card stack-sm">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <div style="font-weight:800;">${t('thisWeekVsLast')}</div>
            <div class="small muted">${summary.goalMet ? t('weeklyGoalHit') : t('moreToHitGoal', { n: summary.remainingForGoal })}</div>
          </div>
          ${summary.prsThisWeek > 0 ? `<span class="badge badge-gold">${icon('trophy', { size: 12 })} ${summary.prsThisWeek} PR</span>` : ''}
        </div>
        <div class="stats-strip">
          <div class="stat-tile">
            <div class="stat-value">${summary.current.count}</div>
            <div class="stat-label">${t('workouts')} (${summary.previous.count})</div>
          </div>
          <div class="stat-tile">
            <div class="stat-value">${formatVolume(summary.current.volume, unit)}</div>
            <div class="stat-label">${summary.previous.volume > 0 ? `${summary.volumeDeltaPct >= 0 ? '+' : ''}${summary.volumeDeltaPct}%` : t('volume')}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-value">${formatDurationHuman(summary.current.durationSeconds)}</div>
            <div class="stat-label">${summary.current.sets} ${t('setsDone')}</div>
          </div>
        </div>
      </div>

      <div class="card stack-sm">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <div style="font-weight:800;">${t('weeklyTraining')}</div>
            <div class="small muted">${progressState.weeklyMetric === 'volume' ? `${t('volume')} (${weightLabel(unit)})` : t('sessionsBtn')}</div>
          </div>
          <div class="row" style="gap:4px;">
            <button type="button" class="btn btn-xs ${progressState.weeklyMetric === 'workouts' ? 'btn-primary' : 'btn-secondary'}" aria-pressed="${progressState.weeklyMetric === 'workouts'}" data-wk-metric="workouts">${t('sessionsBtn')}</button>
            <button type="button" class="btn btn-xs ${progressState.weeklyMetric === 'volume' ? 'btn-primary' : 'btn-secondary'}" aria-pressed="${progressState.weeklyMetric === 'volume'}" data-wk-metric="volume">${t('volume')}</button>
          </div>
        </div>
        ${renderBarChartSVG(weeklyItems, {
          valueFormatter: (v) => (progressState.weeklyMetric === 'volume' && v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)),
        })}
      </div>

      <div class="card stack-sm">
        <div style="font-weight:800;">${t('exerciseProgression')}</div>
        ${
          loggedExercises.length > 0
            ? `
            <select id="prog-ex-select" class="select" aria-label="Select exercise for progression chart">
              ${loggedExercises
                .map(
                  (e) =>
                    `<option value="${escapeHtml(e.id)}" ${e.id === progressState.selectedExerciseId ? 'selected' : ''}>${escapeHtml(localizeExerciseName(e))}</option>`
                )
                .join('')}
            </select>
            <div class="chip-bar">
              ${availableMetrics
                .map(
                  ([k, lbl]) =>
                    `<button type="button" class="chip ${progressState.exerciseMetric === k ? 'active' : ''}" aria-pressed="${progressState.exerciseMetric === k}" data-ex-metric="${k}">${lbl}</button>`
                )
                .join('')}
            </div>
            ${progressionHtml}
          `
            : progressionHtml
        }
      </div>

      <div class="card stack-sm">
        <div class="row-wrap" style="justify-content:space-between;">
          <div>
            <div style="font-weight:800;">${t('muscleBalance')}</div>
            <div class="small muted">${progressState.muscleWindowDays === 7 ? 'Target: 8–18 sets / muscle / week' : t('workingSets')}</div>
          </div>
          <div class="row" style="gap:4px;">
            <button type="button" class="btn btn-xs ${progressState.muscleWindowDays === 7 ? 'btn-primary' : 'btn-secondary'}" aria-pressed="${progressState.muscleWindowDays === 7}" data-muscle-days="7">7d</button>
            <button type="button" class="btn btn-xs ${progressState.muscleWindowDays === 30 ? 'btn-primary' : 'btn-secondary'}" aria-pressed="${progressState.muscleWindowDays === 30}" data-muscle-days="30">30d</button>
          </div>
        </div>
        ${
          muscles.length > 0
            ? `<div class="stack-sm">
                ${muscles
                  .map(
                    (m) => {
                      const zoneBadge =
                        progressState.muscleWindowDays === 7
                          ? m.sets >= 8 && m.sets <= 20
                            ? '<span class="badge badge-success">Optimal</span>'
                            : m.sets > 20
                            ? '<span class="badge badge-warning">High</span>'
                            : ''
                          : '';
                      return `
                  <div class="bar-row">
                    <div class="row-between small">
                      <span class="row" style="gap:6px;"><strong>${escapeHtml(localizeMuscle(m.muscleId, MUSCLE_MAP[m.muscleId]?.label || m.muscleId))}</strong>${zoneBadge}</span>
                      <span class="muted mono">${formatNumber(m.sets)} ${t('setsDone')}</span>
                    </div>
                    <div class="bar-track"><div class="bar-fill" style="width:${Math.round((m.sets / maxMuscleSets) * 100)}%"></div></div>
                  </div>
                `;
                    }
                  )
                  .join('')}
              </div>`
            : '<p class="muted small" style="margin:0;">Log workouts to see which muscle groups you are training most.</p>'
        }
      </div>
    </div>
  `;

  bodyEl.querySelectorAll('[data-wk-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      progressState.weeklyMetric = btn.dataset.wkMetric;
      renderChartsTab(bodyEl, unit);
    });
  });

  bodyEl.querySelector('#prog-ex-select')?.addEventListener('change', (e) => {
    progressState.selectedExerciseId = e.target.value;
    renderChartsTab(bodyEl, unit);
  });

  bodyEl.querySelectorAll('[data-ex-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      progressState.exerciseMetric = btn.dataset.exMetric;
      renderChartsTab(bodyEl, unit);
    });
  });

  bodyEl.querySelectorAll('[data-muscle-days]').forEach((btn) => {
    btn.addEventListener('click', () => {
      progressState.muscleWindowDays = Number(btn.dataset.muscleDays) || 7;
      renderChartsTab(bodyEl, unit);
    });
  });
}

function renderRecoveryTab(bodyEl) {
  const recovery = getMuscleRecovery(store.workouts, store.exerciseLookup);
  const recMap = Object.fromEntries(recovery.map((r) => [r.id, r]));

  const fillFor = (id) => {
    const item = recMap[id];
    if (!item) return 'var(--bg-surface-2)';
    if (item.status === 'fatigued') return 'var(--danger)';
    if (item.status === 'recovering') return 'var(--warning)';
    return 'var(--accent)';
  };

  const freshList = recovery.filter((r) => r.status === 'fresh').map((r) => localizeRecoveryGroup(r.id, r.label));
  const fatiguedList = recovery.filter((r) => r.status === 'fatigued').map((r) => localizeRecoveryGroup(r.id, r.label));

  const recoveryAriaSummary = `Muscle recovery heatmap: ${freshList.length} muscle groups fresh, ${fatiguedList.length} fatigued.`;

  // Clean front & back schematic SVG muscle recovery heatmap
  const bodySvg = `
    <svg viewBox="0 0 320 195" direction="ltr" class="chart-svg" style="max-height:205px;" role="img" aria-label="${escapeHtml(recoveryAriaSummary)}">
      <!-- Front Figure -->
      <text x="80" y="14" text-anchor="middle" fill="var(--text-secondary)" font-size="10" font-weight="700">FRONT</text>
      <circle cx="80" cy="30" r="10" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
      <!-- Shoulders (front) -->
      <rect x="46" y="44" width="14" height="18" rx="6" fill="${fillFor('shoulders')}" opacity="0.88"><title>Shoulders: ${recMap.shoulders?.recoveryPct}%</title></rect>
      <rect x="100" y="44" width="14" height="18" rx="6" fill="${fillFor('shoulders')}" opacity="0.88"><title>Shoulders: ${recMap.shoulders?.recoveryPct}%</title></rect>
      <!-- Chest -->
      <rect x="62" y="45" width="36" height="22" rx="6" fill="${fillFor('chest')}" opacity="0.92"><title>Chest: ${recMap.chest?.recoveryPct}%</title></rect>
      <!-- Biceps -->
      <rect x="45" y="64" width="13" height="28" rx="5" fill="${fillFor('biceps')}" opacity="0.88"><title>Biceps: ${recMap.biceps?.recoveryPct}%</title></rect>
      <rect x="102" y="64" width="13" height="28" rx="5" fill="${fillFor('biceps')}" opacity="0.88"><title>Biceps: ${recMap.biceps?.recoveryPct}%</title></rect>
      <!-- Core / Abs -->
      <rect x="65" y="70" width="30" height="34" rx="6" fill="${fillFor('core')}" opacity="0.9"><title>Core: ${recMap.core?.recoveryPct}%</title></rect>
      <!-- Quads -->
      <rect x="61" y="108" width="17" height="44" rx="7" fill="${fillFor('quads')}" opacity="0.92"><title>Quads: ${recMap.quads?.recoveryPct}%</title></rect>
      <rect x="82" y="108" width="17" height="44" rx="7" fill="${fillFor('quads')}" opacity="0.92"><title>Quads: ${recMap.quads?.recoveryPct}%</title></rect>
      <!-- Front Lower Legs -->
      <rect x="63" y="155" width="13" height="32" rx="5" fill="${fillFor('calves')}" opacity="0.72"><title>Calves: ${recMap.calves?.recoveryPct}%</title></rect>
      <rect x="84" y="155" width="13" height="32" rx="5" fill="${fillFor('calves')}" opacity="0.72"><title>Calves: ${recMap.calves?.recoveryPct}%</title></rect>

      <!-- Back Figure -->
      <text x="240" y="14" text-anchor="middle" fill="var(--text-secondary)" font-size="10" font-weight="700">BACK</text>
      <circle cx="240" cy="30" r="10" fill="var(--bg-surface-2)" stroke="var(--border-strong)" />
      <!-- Rear Shoulders -->
      <rect x="206" y="44" width="14" height="18" rx="6" fill="${fillFor('shoulders')}" opacity="0.88"><title>Shoulders: ${recMap.shoulders?.recoveryPct}%</title></rect>
      <rect x="260" y="44" width="14" height="18" rx="6" fill="${fillFor('shoulders')}" opacity="0.88"><title>Shoulders: ${recMap.shoulders?.recoveryPct}%</title></rect>
      <!-- Back & Lats -->
      <rect x="222" y="45" width="36" height="38" rx="7" fill="${fillFor('back')}" opacity="0.92"><title>Back &amp; Lats: ${recMap.back?.recoveryPct}%</title></rect>
      <!-- Triceps -->
      <rect x="205" y="64" width="13" height="28" rx="5" fill="${fillFor('triceps')}" opacity="0.88"><title>Triceps: ${recMap.triceps?.recoveryPct}%</title></rect>
      <rect x="262" y="64" width="13" height="28" rx="5" fill="${fillFor('triceps')}" opacity="0.88"><title>Triceps: ${recMap.triceps?.recoveryPct}%</title></rect>
      <!-- Glutes -->
      <rect x="222" y="86" width="36" height="22" rx="8" fill="${fillFor('glutes')}" opacity="0.92"><title>Glutes: ${recMap.glutes?.recoveryPct}%</title></rect>
      <!-- Hamstrings -->
      <rect x="221" y="111" width="17" height="41" rx="7" fill="${fillFor('hamstrings')}" opacity="0.92"><title>Hamstrings: ${recMap.hamstrings?.recoveryPct}%</title></rect>
      <rect x="242" y="111" width="17" height="41" rx="7" fill="${fillFor('hamstrings')}" opacity="0.92"><title>Hamstrings: ${recMap.hamstrings?.recoveryPct}%</title></rect>
      <!-- Calves -->
      <rect x="223" y="155" width="13" height="32" rx="5" fill="${fillFor('calves')}" opacity="0.92"><title>Calves: ${recMap.calves?.recoveryPct}%</title></rect>
      <rect x="244" y="155" width="13" height="32" rx="5" fill="${fillFor('calves')}" opacity="0.92"><title>Calves: ${recMap.calves?.recoveryPct}%</title></rect>
    </svg>
  `;

  const barsHtml = recovery
    .map((r) => {
      const color = r.status === 'fatigued' ? 'var(--danger)' : r.status === 'recovering' ? 'var(--warning)' : 'var(--accent)';
      const badgeCls = r.status === 'fatigued' ? 'badge-danger' : r.status === 'recovering' ? 'badge-warning' : 'badge-success';
      const trainedText =
        r.hoursSince === null
          ? t('notTrained7d')
          : r.hoursSince < 24
          ? t('trainedHoursAgo', { h: r.hoursSince, s: r.setsLast7d })
          : t('trainedDaysAgo', { d: Math.round(r.hoursSince / 24), s: r.setsLast7d });
      return `
        <div class="bar-row">
          <div class="row-between small">
            <div>
              <strong>${escapeHtml(localizeRecoveryGroup(r.id, r.label))}</strong>
              <span class="muted" style="font-size:0.74rem;margin-inline-start:6px;">${trainedText}</span>
            </div>
            <span class="badge ${badgeCls}">${r.recoveryPct}%</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${r.recoveryPct}%;background:${color};"></div></div>
        </div>
      `;
    })
    .join('');

  bodyEl.innerHTML = `
    <div class="stack-md">
      <div class="card stack-sm">
        <div style="font-weight:800;">${t('muscleReadiness')}</div>
        <div class="row-wrap" style="gap:6px;">
          <span class="badge badge-success">${t('fresh')} (88%+)</span>
          <span class="badge badge-warning">${t('recovering')} (55–87%)</span>
          <span class="badge badge-danger">${t('fatigued')} (&lt;55%)</span>
        </div>
        ${bodySvg}
        <div class="callout callout-info" style="margin-top:4px;">
          ${
            fatiguedList.length > 0
              ? `<strong>${t('restingLabel')}:</strong> ${escapeHtml(fatiguedList.join(', '))}. <strong>${t('readyTodayLabel')}:</strong> ${escapeHtml(freshList.slice(0, 4).join(', ') || 'Light mobility / cardio')}.`
              : `<strong>${t('allFreshTitle')}</strong> ${t('allFreshDesc')}`
          }
        </div>
      </div>

      <div class="card stack-sm">
        <div style="font-weight:800;">${t('estRecoveryByMuscle')}</div>
        <div class="stack-sm">${barsHtml}</div>
      </div>
    </div>
  `;
}

function renderPRsTab(bodyEl, unit) {
  const prMap = computeAllPersonalRecords(store.workouts, null, store.exerciseLookup);
  const fallbackMap = new Map();
  for (const w of store.workouts) {
    for (const ex of w.exercises || []) {
      if (!fallbackMap.has(ex.exerciseId)) {
        fallbackMap.set(ex.exerciseId, {
          name: localizeExerciseName(ex, ex.exerciseId),
          trackingType: ex.trackingType || 'weight_reps',
        });
      }
    }
  }

  const allPrs = [...prMap.values()]
    .filter((r) => r.totalSessions > 0)
    .map((r) => {
      const fb = fallbackMap.get(r.exerciseId);
      return {
        ...r,
        meta: store.getExercise(r.exerciseId) || {
          id: r.exerciseId,
          name: fb?.name || r.exerciseId,
          trackingType: fb?.trackingType || 'weight_reps',
        },
      };
    })
    .sort((a, b) => a.meta.name.localeCompare(b.meta.name));

  const renderCards = () => {
    const q = progressState.prQuery.trim().toLowerCase();
    const filtered = q ? allPrs.filter((r) => r.meta.name.toLowerCase().includes(q)) : allPrs;
    const listEl = bodyEl.querySelector('#pr-cards-list');
    if (!listEl) return;

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="card empty-state">
          <div class="empty-state-icon">${icon('trophy', { size: 24 })}</div>
          <h3>${allPrs.length === 0 ? 'No Personal Records Yet' : 'No Matching Records'}</h3>
          <p>${allPrs.length === 0 ? 'Complete working sets in any workout and IronGuide will automatically track your best lifts, 1RM, volume, and times.' : 'Try a different search term.'}</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered
      .map((r) => {
        const boxes = [];
        if (r.minAssistance) {
          boxes.push(`<div class="pr-box"><div class="pr-box-label">Least Assistance</div><div class="pr-box-val">-${formatWeight(r.minAssistance.value, unit)}</div><div class="muted" style="font-size:0.68rem;">${r.minAssistance.reps} reps · ${formatDateShort(r.minAssistance.date)}</div></div>`);
        }
        if (r.maxWeight) {
          boxes.push(`<div class="pr-box"><div class="pr-box-label">Heaviest Weight</div><div class="pr-box-val">${formatWeight(r.maxWeight.value, unit)}</div><div class="muted" style="font-size:0.68rem;">${r.maxWeight.reps ? `${r.maxWeight.reps} reps · ` : ''}${formatDateShort(r.maxWeight.date)}</div></div>`);
        }
        if (r.max1RM) {
          boxes.push(`<div class="pr-box"><div class="pr-box-label">Best Est. 1RM</div><div class="pr-box-val">${formatWeight(r.max1RM.value, unit)}</div><div class="muted" style="font-size:0.68rem;">${formatDateShort(r.max1RM.date)}</div></div>`);
        }
        if (r.bestSessionVolume) {
          boxes.push(`<div class="pr-box"><div class="pr-box-label">Best Session Vol.</div><div class="pr-box-val">${formatVolume(r.bestSessionVolume.value, unit)}</div><div class="muted" style="font-size:0.68rem;">${formatDateShort(r.bestSessionVolume.date)}</div></div>`);
        }
        if (r.maxReps && (!r.maxWeight || r.meta.trackingType === 'bodyweight_reps')) {
          boxes.push(`<div class="pr-box"><div class="pr-box-label">Most Reps</div><div class="pr-box-val">${r.maxReps.value} reps</div><div class="muted" style="font-size:0.68rem;">${formatDateShort(r.maxReps.date)}</div></div>`);
        }
        if (r.maxDuration) {
          boxes.push(`<div class="pr-box"><div class="pr-box-label">Longest Duration</div><div class="pr-box-val">${formatDuration(r.maxDuration.value)}</div><div class="muted" style="font-size:0.68rem;">${formatDateShort(r.maxDuration.date)}</div></div>`);
        }
        if (r.maxDistance) {
          const distStr =
            r.meta.trackingType === 'weight_distance'
              ? formatShortDistance(r.maxDistance.value, unit)
              : formatDistance(r.maxDistance.value, unit);
          boxes.push(`<div class="pr-box"><div class="pr-box-label">Farthest Distance</div><div class="pr-box-val">${distStr}</div><div class="muted" style="font-size:0.68rem;">${formatDateShort(r.maxDistance.date)}</div></div>`);
        }

        return `
          <div class="card stack-sm">
            <div class="row-between">
              <button type="button" class="ex-card-title-btn" data-pr-detail="${escapeHtml(r.exerciseId)}">${escapeHtml(localizeExerciseName(r.meta))}</button>
              <span class="badge">${r.totalSessions} session${r.totalSessions === 1 ? '' : 's'}</span>
            </div>
            <div class="pr-grid">${boxes.join('')}</div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-pr-detail]').forEach((btn) => {
      btn.addEventListener('click', () => openExerciseDetail(btn.dataset.prDetail));
    });
  };

  bodyEl.innerHTML = `
    <div class="stack-sm">
      ${
        allPrs.length > 0
          ? `<div class="search-box">
              ${icon('search', { size: 17 })}
              <input type="search" class="input" id="pr-search" aria-label="Filter personal records" placeholder="Filter personal records..." value="${escapeHtml(progressState.prQuery)}" />
            </div>`
          : ''
      }
      <div class="stack-sm" id="pr-cards-list"></div>
    </div>
  `;

  bodyEl.querySelector('#pr-search')?.addEventListener('input', (e) => {
    progressState.prQuery = e.target.value;
    renderCards();
  });

  renderCards();
}

function renderBodyTab(bodyEl, unit, rerenderParent) {
  const entries = store.measurements;
  const fieldDef = BODY_MEASUREMENT_FIELDS.find((f) => f.id === progressState.bodyField) || BODY_MEASUREMENT_FIELDS[0];

  const convertForDisplay = (rawVal, field) => {
    if (rawVal === null || rawVal === undefined || rawVal === '') return null;
    if (field.unitType === 'weight') return kgToDisplay(rawVal, unit);
    if (field.unitType === 'length') return cmToDisplay(rawVal, unit);
    return roundTo(Number(rawVal), 1);
  };

  const unitSuffix = (field) => {
    if (field.unitType === 'weight') return weightLabel(unit);
    if (field.unitType === 'length') return lengthLabel(unit);
    return '%';
  };

  const pts = [...entries]
    .reverse()
    .filter((m) => m[fieldDef.id] !== undefined && m[fieldDef.id] !== null && m[fieldDef.id] !== '' && Number.isFinite(Number(m[fieldDef.id])))
    .map((m) => ({ date: m.date, value: convertForDisplay(m[fieldDef.id], fieldDef) }));

  const latestVal = pts.length > 0 ? pts[pts.length - 1].value : null;
  const delta = pts.length > 1 ? roundTo(pts[pts.length - 1].value - pts[0].value, 1) : null;

  bodyEl.innerHTML = `
    <div class="stack-md">
      <button type="button" class="btn btn-primary btn-block" id="bm-add-btn">${icon('plus', { size: 18 })} ${t('logBodyMeasurement')}</button>

      <div class="card stack-sm">
        <div class="row-wrap" style="justify-content:space-between;">
          <select id="bm-field-select" class="select" style="width:auto;min-height:40px;padding:6px 10px;" aria-label="Choose measurement to chart">
            ${BODY_MEASUREMENT_FIELDS.map(
              (f) => `<option value="${f.id}" ${f.id === fieldDef.id ? 'selected' : ''}>${escapeHtml(f.label)} (${unitSuffix(f)})</option>`
            ).join('')}
          </select>
          ${
            latestVal !== null
              ? `<div style="text-align:end;">
                  <div style="font-weight:900;font-size:1.05rem;">${formatNumber(latestVal)} ${unitSuffix(fieldDef)}</div>
                  ${delta !== null ? `<div class="small muted">${delta > 0 ? '+' : ''}${formatNumber(delta)} ${unitSuffix(fieldDef)} overall</div>` : ''}
                </div>`
              : ''
          }
        </div>
        ${renderLineChartSVG(pts, { unitLabel: unitSuffix(fieldDef), emptyText: `Log ${fieldDef.label.toLowerCase()} entries to see your trend.` })}
      </div>

      <div class="section-head" style="margin-bottom:0;">
        <h3 class="section-title">${t('measurementHistory', { n: entries.length })}</h3>
      </div>

      <div class="stack-sm">
        ${
          entries.length > 0
            ? entries
                .map((m) => {
                  const badges = BODY_MEASUREMENT_FIELDS.filter(
                    (f) => m[f.id] !== undefined && m[f.id] !== null && m[f.id] !== '' && Number.isFinite(Number(m[f.id]))
                  )
                    .map((f) => `<span class="badge">${escapeHtml(f.label)}: ${formatNumber(convertForDisplay(m[f.id], f))} ${unitSuffix(f)}</span>`)
                    .join('');
                  return `
                    <div class="card stack-sm" style="padding:12px;">
                      <div class="row-between">
                        <strong>${formatDateShort(m.date)}</strong>
                        <div class="row" style="gap:4px;">
                          <button type="button" class="icon-btn" data-bm-edit="${escapeHtml(m.id)}" aria-label="Edit entry">${icon('edit', { size: 16 })}</button>
                          <button type="button" class="icon-btn" style="color:var(--danger);" data-bm-del="${escapeHtml(m.id)}" aria-label="Delete entry">${icon('trash', { size: 16 })}</button>
                        </div>
                      </div>
                      <div class="row-wrap">${badges}</div>
                      ${m.note ? `<div class="small muted">${escapeHtml(m.note)}</div>` : ''}
                    </div>
                  `;
                })
                .join('')
            : '<div class="card empty-state" style="padding:24px 12px;"><p style="margin:0;">No body measurements logged yet.</p></div>'
        }
      </div>
    </div>
  `;

  bodyEl.querySelector('#bm-add-btn')?.addEventListener('click', () => {
    openMeasurementModal(null, unit, rerenderParent);
  });

  bodyEl.querySelector('#bm-field-select')?.addEventListener('change', (e) => {
    progressState.bodyField = e.target.value;
    renderBodyTab(bodyEl, unit, rerenderParent);
  });

  bodyEl.querySelectorAll('[data-bm-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const entry = store.measurements.find((m) => m.id === btn.dataset.bmEdit);
      if (entry) openMeasurementModal(entry, unit, rerenderParent);
    });
  });

  bodyEl.querySelectorAll('[data-bm-del]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await confirmDialog({
        title: 'Delete Measurement?',
        message: 'Remove this body measurement entry?',
        confirmLabel: 'Delete',
        danger: true,
      });
      if (ok) {
        await store.deleteMeasurement(btn.dataset.bmDel);
        showToast('Measurement deleted');
        rerenderParent();
      }
    });
  });
}

function openMeasurementModal(existing, unit, onSaved) {
  // Use local timezone date key (never UTC toISOString!) so dates never shift by +/- 1 day
  const dateStr = toDateKey(existing?.date || Date.now());

  const valForInput = (f) => {
    const raw = existing?.[f.id];
    if (raw === undefined || raw === null || raw === '') return '';
    if (f.unitType === 'weight') return kgToDisplay(raw, unit);
    if (f.unitType === 'length') return cmToDisplay(raw, unit);
    return raw;
  };

  const unitFor = (f) => (f.unitType === 'weight' ? weightLabel(unit) : f.unitType === 'length' ? lengthLabel(unit) : '%');

  openModal({
    title: existing ? 'Edit Body Measurement' : 'Log Body Measurement',
    bodyHtml: `
      <div class="stack-md">
        <div class="field">
          <label class="field-label" for="bm-date">Date</label>
          <input id="bm-date" type="date" class="input" value="${dateStr}" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          ${BODY_MEASUREMENT_FIELDS.map(
            (f) => `
            <div class="field">
              <label class="field-label" for="bm-${f.id}">${escapeHtml(f.label)} (${unitFor(f)})</label>
              <input id="bm-${f.id}" type="number" inputmode="decimal" step="0.1" min="0" class="input" placeholder="—" value="${escapeHtml(valForInput(f))}" />
            </div>
          `
          ).join('')}
        </div>
        <div class="field">
          <label class="field-label" for="bm-note">Note (optional)</label>
          <input id="bm-note" type="text" class="input" placeholder="Morning fasted weigh-in..." value="${escapeHtml(existing?.note || '')}" />
        </div>
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-bm-cancel>Cancel</button>
      <button type="button" class="btn btn-primary grow" data-bm-save>Save Entry</button>
    `,
    onMount({ bodyEl, footerEl, close }) {
      footerEl.querySelector('[data-bm-cancel]')?.addEventListener('click', close);
      footerEl.querySelector('[data-bm-save]')?.addEventListener('click', async () => {
        const dateVal = bodyEl.querySelector('#bm-date').value;
        // Preserve original exact timestamp when editing without changing the date picker
        const ts =
          existing && dateVal === dateStr
            ? existing.date
            : dateVal
            ? new Date(`${dateVal}T12:00:00`).getTime()
            : Date.now();
        const entry = {
          id: existing?.id,
          date: Number.isNaN(ts) ? Date.now() : ts,
          note: bodyEl.querySelector('#bm-note').value.trim(),
        };

        let hasAny = false;
        for (const f of BODY_MEASUREMENT_FIELDS) {
          const raw = bodyEl.querySelector(`#bm-${f.id}`).value.trim();
          if (raw === '') continue;
          const num = Number(raw);
          if (!Number.isFinite(num)) {
            showToast(`Invalid number for ${f.label}.`, { type: 'error' });
            return;
          }
          if (f.unitType === 'percent') {
            if (num < 1 || num > 75) {
              showToast('Body fat % must be between 1% and 75%.', { type: 'error' });
              return;
            }
            entry[f.id] = roundTo(num, 1);
            hasAny = true;
          } else {
            if (num <= 0) {
              showToast(`${f.label} must be greater than 0.`, { type: 'error' });
              return;
            }
            const stored = f.unitType === 'weight' ? displayToKg(num, unit) : displayToCm(num, unit);
            if (stored !== null && stored > 0) {
              entry[f.id] = stored;
              hasAny = true;
            }
          }
        }

        if (!hasAny) {
          showToast('Enter at least one measurement value.', { type: 'error' });
          return;
        }

        try {
          await store.saveMeasurement(entry);
          showToast('Body measurement saved', { type: 'success' });
          close();
          onSaved();
        } catch {
          showToast('Could not save body measurement.', { type: 'error' });
        }
      });
    },
  });
}
