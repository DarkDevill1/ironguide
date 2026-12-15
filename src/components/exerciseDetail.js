/**
 * Exercise Detail & Form Guide bottom sheet.
 * Shows step-by-step instructions, common mistakes, safety tips, muscles,
 * alternatives (clickable!), personal records, and recent history for the exercise.
 */

import { store } from '../state/store.js';
import { CATEGORY_MAP, DIFFICULTY_MAP, MUSCLE_MAP, TRACKING_TYPE_MAP } from '../data/taxonomy.js';
import { computeAllPersonalRecords, formatSetCompact, getExerciseProgression } from '../services/analytics.js';
import {
  formatDateShort,
  formatWeight,
  formatDuration,
  kgToDisplay,
  kmToDisplay,
  kmToShortDisplay,
  weightLabel,
  distanceLabel,
  shortDistanceLabel,
} from '../services/units.js';
import { openModal, confirmDialog } from './modal.js';
import { renderLineChartSVG } from './charts.js';
import { icon } from './icons.js';
import { t, localizeMuscle, localizeExerciseName, localizeEquipment, exerciseVideoUrl, localizeGuide } from '../services/i18n.js';
import { escapeHtml, showToast } from './toast.js';
import { openCustomExerciseModal } from './customExerciseModal.js';

export function openExerciseDetail(exerciseId, { onSwap = null, onAdd = null } = {}) {
  const ex = store.getExercise(exerciseId);
  if (!ex) {
    showToast('Exercise not found', { type: 'error' });
    return;
  }

  let activeTab = 'guide'; // 'guide' | 'history'
  const unit = store.settings.unit;
  const isFav = store.getFavoriteIds().has(ex.id);
  const diff = DIFFICULTY_MAP[ex.difficulty] || DIFFICULTY_MAP.beginner;
  const cat = CATEGORY_MAP[ex.category];
  const tracking = TRACKING_TYPE_MAP[ex.trackingType];

  const prs = computeAllPersonalRecords(store.workouts, null, store.exerciseLookup).get(ex.id);
  const sessions = store.workouts
    .filter((w) => (w.exercises || []).some((e) => e.exerciseId === ex.id))
    .slice(0, 12);

  const renderBody = () => {
    const primaryBadges = (ex.primaryMuscles || [])
      .map((m) => `<span class="badge badge-accent">${escapeHtml(localizeMuscle(m, MUSCLE_MAP[m]?.label || m))}</span>`)
      .join('');
    const secondaryBadges = (ex.secondaryMuscles || [])
      .map((m) => `<span class="badge">${escapeHtml(localizeMuscle(m, MUSCLE_MAP[m]?.label || m))}</span>`)
      .join('');

    const headerMeta = `
      <div class="stack-sm" style="margin-bottom:14px;">
        <div class="row-wrap">
          <span class="badge badge-secondary">${escapeHtml(t(`cat_${ex.category}`) || cat?.label || ex.category)}</span>
          <span class="badge">${escapeHtml(localizeEquipment(ex.equipment || 'Bodyweight'))}</span>
          <span class="badge ${ex.difficulty === 'beginner' ? 'badge-success' : ex.difficulty === 'intermediate' ? 'badge-warning' : 'badge-danger'}">${escapeHtml(t(`diff_${ex.difficulty}`) || diff.label)}</span>
          ${ex.isCustom ? `<span class="badge badge-gold">${t('customBtn')}</span>` : ''}
          <span class="badge mono">${icon('clock', { size: 12 })} ${formatDuration(store.getExerciseRestSeconds(ex.id))}</span>
        </div>
        <div class="row-wrap">${primaryBadges}${secondaryBadges}</div>
        <div class="segmented" role="tablist" aria-label="Exercise detail tabs" style="margin-top:4px;">
          <button type="button" class="segmented-btn ${activeTab === 'guide' ? 'active' : ''}" role="tab" aria-selected="${activeTab === 'guide'}" data-detail-tab="guide">${t('formGuideTab')}</button>
          <button type="button" class="segmented-btn ${activeTab === 'history' ? 'active' : ''}" role="tab" aria-selected="${activeTab === 'history'}" data-detail-tab="history">${t('historyPrsTab', { n: sessions.length })}</button>
        </div>
      </div>
    `;

    if (activeTab === 'guide') {
      const guide = localizeGuide(ex);
      const stepsHtml = guide.steps.length
        ? `<ol class="step-list">${guide.steps
            .map(
              (s, i) =>
                `<li class="step-item"><span class="step-num">${i + 1}</span><span>${escapeHtml(s)}</span></li>`
            )
            .join('')}</ol>`
        : '<p class="muted small">No step-by-step instructions added yet.</p>';

      const mistakesHtml = guide.commonMistakes.length
        ? `<div class="callout callout-warn">
            <strong>${t('commonMistakes')}</strong>
            <ul>${guide.commonMistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
          </div>`
        : '';

      const safetyHtml = guide.safetyTips.length
        ? `<div class="callout callout-safe">
            <strong>${t('safetyTips')}</strong>
            <ul>${guide.safetyTips.map((tItem) => `<li>${escapeHtml(tItem)}</li>`).join('')}</ul>
          </div>`
        : '';

      const beginnerHtml = guide.beginnerTip
        ? `<div class="callout callout-info">
            <strong>${t('firstTimeTip')}:</strong> ${escapeHtml(guide.beginnerTip)}
          </div>`
        : '';

      const altList = (ex.alternatives || [])
        .map((altId) => store.getExercise(altId))
        .filter(Boolean);

      const altsHtml = altList.length
        ? `<div class="stack-sm">
            <div class="field-label">${t('alternativesTitle')}</div>
            <div class="stack-sm">
              ${altList
                .map(
                  (alt) => `
                  <div class="ex-list-item" style="padding:10px 12px;">
                    <button type="button" class="grow" style="text-align:start;" data-open-alt="${escapeHtml(alt.id)}">
                      <div class="ex-list-name" style="font-size:0.88rem;">${escapeHtml(localizeExerciseName(alt))}</div>
                      <div class="ex-list-meta">${escapeHtml(localizeEquipment(alt.equipment))} · ${escapeHtml(t(`diff_${alt.difficulty}`) || DIFFICULTY_MAP[alt.difficulty]?.label || alt.difficulty)}</div>
                    </button>
                    ${
                      onSwap
                        ? `<button type="button" class="btn btn-xs btn-soft" data-swap-alt="${escapeHtml(alt.id)}">${icon('swap', { size: 14 })} ${t('swapBtn')}</button>`
                        : `<button type="button" class="icon-btn" data-open-alt="${escapeHtml(alt.id)}" aria-label="Inspect ${escapeHtml(localizeExerciseName(alt))}">${icon('chevronRight', { size: 16, className: 'icon-dir' })}</button>`
                    }
                  </div>`
                )
                .join('')}
            </div>
          </div>`
        : '';

      return `
        ${headerMeta}
        <div class="stack-md">
          <a class="btn btn-primary btn-block" href="${exerciseVideoUrl(ex)}" target="_blank" rel="noopener noreferrer">${icon('play', { size: 17 })} ${t('watchVideo')}</a>
          <div class="small muted" style="text-align:center;margin-top:-6px;">${t('watchVideoHint')}</div>
          ${beginnerHtml}
          <div class="stack-sm">
            <div class="field-label">${t('stepByStep')}</div>
            ${stepsHtml}
          </div>
          ${mistakesHtml}
          ${safetyHtml}
          ${altsHtml}
          <div class="small muted">Tracks: ${escapeHtml(tracking?.label || ex.trackingType)}</div>
        </div>
      `;
    }

    // History & PRs tab
    const metric =
      ex.trackingType === 'time'
        ? 'duration'
        : ex.trackingType === 'distance_time' || ex.trackingType === 'weight_distance'
        ? 'distance'
        : ex.trackingType === 'reps_only'
        ? 'maxReps'
        : ex.trackingType === 'assisted_bodyweight'
        ? 'minAssistance'
        : '1rm';
    const rawPoints = getExerciseProgression(store.workouts, ex.id, metric);
    const chartPoints = rawPoints.map((p) => {
      let val = p.value;
      if (metric === '1rm' || metric === 'minAssistance') val = Number(kgToDisplay(val, unit)) || 0;
      else if (metric === 'distance') {
        val =
          ex.trackingType === 'weight_distance'
            ? Number(kmToShortDisplay(val, unit)) || 0
            : Number(kmToDisplay(val, unit)) || 0;
      }
      return { date: p.date, value: val };
    });
    const chartUnitLbl =
      metric === '1rm' || metric === 'minAssistance'
        ? weightLabel(unit)
        : metric === 'distance'
        ? ex.trackingType === 'weight_distance'
          ? shortDistanceLabel(unit)
          : distanceLabel(unit)
        : metric === 'duration'
        ? 's'
        : 'reps';

    const prCards = prs
      ? `<div class="pr-grid">
          ${prs.minAssistance ? `<div class="pr-box"><div class="pr-box-label">Least Assistance</div><div class="pr-box-val">-${formatWeight(prs.minAssistance.value, unit)}</div></div>` : ''}
          ${prs.maxWeight ? `<div class="pr-box"><div class="pr-box-label">Best Weight</div><div class="pr-box-val">${formatWeight(prs.maxWeight.value, unit)}</div></div>` : ''}
          ${prs.max1RM ? `<div class="pr-box"><div class="pr-box-label">Best Est. 1RM</div><div class="pr-box-val">${formatWeight(prs.max1RM.value, unit)}</div></div>` : ''}
          ${prs.maxReps ? `<div class="pr-box"><div class="pr-box-label">Most Reps</div><div class="pr-box-val">${prs.maxReps.value} reps</div></div>` : ''}
          ${prs.maxDuration ? `<div class="pr-box"><div class="pr-box-label">Longest Time</div><div class="pr-box-val">${formatDuration(prs.maxDuration.value)}</div></div>` : ''}
        </div>`
      : '<p class="muted small">Complete a set of this exercise in a workout to unlock Personal Records.</p>';

    const sessionList = sessions.length
      ? sessions
          .map((w) => {
            const match = w.exercises.find((e) => e.exerciseId === ex.id);
            const completedSets = (match?.sets || []).filter((s) => s.completed);
            return `
              <div class="card" style="padding:12px;">
                <div class="row-between" style="margin-bottom:6px;">
                  <strong>${escapeHtml(w.name)}</strong>
                  <span class="small muted">${formatDateShort(w.startedAt)}</span>
                </div>
                <div class="row-wrap">
                  ${completedSets
                    .map(
                      (s, idx) =>
                        `<span class="badge">${s.type === 'warmup' ? 'W' : idx + 1}: ${escapeHtml(formatSetCompact(s, ex.trackingType, unit))}</span>`
                    )
                    .join('')}
                </div>
                ${match?.note ? `<div class="small muted" style="margin-top:6px;">Note: ${escapeHtml(match.note)}</div>` : ''}
              </div>
            `;
          })
          .join('')
      : '<p class="muted small">No past sessions logged yet.</p>';

    return `
      ${headerMeta}
      <div class="stack-md">
        ${prCards}
        ${chartPoints.length > 0 ? `<div class="card" style="padding:10px;">${renderLineChartSVG(chartPoints, { unitLabel: chartUnitLbl })}</div>` : ''}
        <div class="stack-sm">
          <div class="field-label">Recent Sessions</div>
          ${sessionList}
        </div>
      </div>
    `;
  };

  const footerActions = [];
  footerActions.push(
    `<button type="button" class="btn btn-secondary" data-toggle-fav aria-label="Toggle favorite">${icon('star', { size: 17, filled: isFav })} ${isFav ? 'Saved' : 'Save'}</button>`
  );
  if (ex.isCustom) {
    footerActions.push(`<button type="button" class="btn btn-secondary" data-edit-custom>${icon('edit', { size: 16 })} Edit</button>`);
    footerActions.push(`<button type="button" class="btn btn-danger" data-delete-custom aria-label="Delete custom exercise">${icon('trash', { size: 16 })}</button>`);
  }
  if (onAdd) {
    footerActions.push(`<button type="button" class="btn btn-primary grow" data-add-ex>${icon('plus', { size: 17 })} Add Exercise</button>`);
  }

  openModal({
    title: localizeExerciseName(ex),
    bodyHtml: renderBody(),
    footerHtml: footerActions.join(''),
    onMount({ bodyEl, footerEl, close }) {
      const bindBodyEvents = () => {
        bodyEl.querySelectorAll('[data-detail-tab]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeTab = btn.dataset.detailTab;
            bodyEl.innerHTML = renderBody();
            bindBodyEvents();
          });
        });
        bodyEl.querySelectorAll('[data-open-alt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const altId = btn.dataset.openAlt;
            close();
            openExerciseDetail(altId, { onSwap, onAdd });
          });
        });
        bodyEl.querySelectorAll('[data-swap-alt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const altId = btn.dataset.swapAlt;
            if (onSwap) onSwap(altId);
            close();
          });
        });
      };

      bindBodyEvents();

      const favBtn = footerEl?.querySelector('[data-toggle-fav]');
      favBtn?.addEventListener('click', async () => {
        const nowFav = await store.toggleFavorite(ex.id);
        favBtn.innerHTML = `${icon('star', { size: 17, filled: nowFav })} ${nowFav ? 'Saved' : 'Save'}`;
        showToast(nowFav ? 'Added to favorites' : 'Removed from favorites');
      });

      footerEl?.querySelector('[data-add-ex]')?.addEventListener('click', () => {
        onAdd(ex.id);
        close();
      });

      footerEl?.querySelector('[data-edit-custom]')?.addEventListener('click', () => {
        close();
        openCustomExerciseModal(ex);
      });

      footerEl?.querySelector('[data-delete-custom]')?.addEventListener('click', async () => {
        const inRoutines = store.routines.filter((r) => (r.exercises || []).some((e) => e.exerciseId === ex.id)).length;
        const inActive = (store.activeWorkout?.exercises || []).some((e) => e.exerciseId === ex.id);
        const extraWarn =
          inRoutines || inActive
            ? ` It is currently used in ${inActive ? 'your active workout' : ''}${inActive && inRoutines ? ' and ' : ''}${inRoutines ? `${inRoutines} routine${inRoutines > 1 ? 's' : ''}` : ''}.`
            : '';
        const ok = await confirmDialog({
          title: 'Delete Custom Exercise?',
          message: `Delete "${ex.name}"?${extraWarn} Past workouts will keep their logged numbers.`,
          confirmLabel: 'Delete',
          danger: true,
        });
        if (ok) {
          await store.deleteCustomExercise(ex.id);
          showToast('Custom exercise deleted');
          close();
        }
      });
    },
  });
}
