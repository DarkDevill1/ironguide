/**
 * Home / Workout Hub view:
 * - Active workout resume banner
 * - Weekly stats & Weekly Summary card (This Week vs Last Week)
 * - Beginner coach quick-start CTA & Glossary
 * - My Routines & Curated Beginner/Intermediate Plans
 */

import { store, generateId, deepClone } from '../state/store.js';
import { CURATED_PLANS } from '../data/plans.js';
import { BEGINNER_GLOSSARY, DIFFICULTY_MAP, MUSCLE_MAP } from '../data/taxonomy.js';
import { getStreakInfo, getWorkoutStats, getWeeklySummary } from '../services/analytics.js';
import { formatDuration, formatDurationHuman, formatVolume, formatDateShort } from '../services/units.js';
import { t, localizeMuscle, localizeExerciseName } from '../services/i18n.js';
import { icon } from '../components/icons.js';
import { openModal, confirmDialog } from '../components/modal.js';
import { escapeHtml, showToast } from '../components/toast.js';

let planFilter = 'all'; // 'all' | 'beginner' | 'intermediate' | 'home'

export function renderHomeView(container, { navigate }) {
  const unit = store.settings.unit || 'kg';
  const streak = getStreakInfo(store.workouts, store.settings.weeklyGoal || 3);
  const weekly = getWeeklySummary(store.workouts, store.exerciseLookup, store.settings.weeklyGoal || 3);
  const active = store.activeWorkout;
  const beginner = store.settings.beginnerMode;
  const isBrandNew = store.workouts.length === 0 && store.routines.length === 0;

  let activeBannerHtml = '';
  if (active) {
    const elapsedSec = Math.max(0, Math.round((Date.now() - (active.startedAt || Date.now())) / 1000));
    const stats = getWorkoutStats(active);
    activeBannerHtml = `
      <div class="resume-banner">
        <div class="grow" style="min-width:0;">
          <div class="badge badge-accent" style="margin-bottom:4px;">${t('workoutInProgress')}</div>
          <div style="font-weight:800;font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(active.name)}</div>
          <div class="small muted">${formatDuration(elapsedSec)} · ${t('setsLogged', { n: stats.completedSets })}</div>
        </div>
        <div class="row">
          <button type="button" class="btn btn-primary btn-sm" id="home-resume-btn">${t('resume')}</button>
        </div>
      </div>
    `;
  }

  const beginnerBannerHtml = beginner
    ? `
      <div class="beginner-banner stack-sm">
        <div class="row-between" style="gap:10px;">
          <div class="grow">
            <strong>${t('beginnerModeOn')}</strong>
            <div class="muted" style="margin-top:2px;">${t('beginnerBannerDesc')}</div>
          </div>
          <button type="button" class="btn btn-xs btn-secondary" id="home-open-glossary">${t('glossary')}</button>
        </div>
        ${
          isBrandNew && !active
            ? `<button type="button" class="btn btn-primary btn-sm btn-block" id="home-quick-beginner-start">${icon('play', { size: 15 })} ${t('startFirstTimerPlan')}</button>`
            : ''
        }
      </div>
    `
    : '';

  const weeklySummaryHtml =
    weekly.current.count > 0 || weekly.previous.count > 0
      ? `
        <div class="card stack-sm">
          <div class="row-between">
            <div style="font-weight:800;">${t('weeklySummary')}</div>
            <span class="badge ${weekly.goalMet ? 'badge-success' : 'badge-secondary'}">
              ${weekly.goalMet ? t('weeklyGoalHit') : t('moreToHitGoal', { n: weekly.remainingForGoal })}
            </span>
          </div>
          <div class="row-wrap">
            <span class="badge">${formatVolume(weekly.current.volume, unit)} ${weekly.previous.volume > 0 ? `(${weekly.volumeDeltaPct >= 0 ? '+' : ''}${weekly.volumeDeltaPct}%)` : ''}</span>
            <span class="badge">${weekly.current.sets} ${t('setsDone')}</span>
            <span class="badge">${icon('clock', { size: 12 })} ${formatDurationHuman(weekly.current.durationSeconds)}</span>
            ${weekly.prsThisWeek > 0 ? `<span class="badge badge-gold">${icon('trophy', { size: 12 })} ${weekly.prsThisWeek} PR</span>` : ''}
            ${weekly.topMuscleId ? `<span class="badge badge-accent">${t('topMuscle', { m: escapeHtml(localizeMuscle(weekly.topMuscleId, MUSCLE_MAP[weekly.topMuscleId]?.label || weekly.topMuscleId)) })}</span>` : ''}
          </div>
        </div>
      `
      : '';

  const routinesHtml = store.routines.length
    ? store.routines
        .map((rt) => {
          const exNames = (rt.exercises || [])
            .map((e) => localizeExerciseName(store.getExercise(e.exerciseId), e.name || e.exerciseId))
            .slice(0, 4);
          const moreCount = Math.max(0, (rt.exercises || []).length - 4);
          const lastDone = store.workouts.find((w) => w.routineId === rt.id);
          return `
            <div class="card stack-sm">
              <div class="row-between">
                <div class="grow" style="min-width:0;">
                  <div style="font-weight:800;font-size:1rem;">${escapeHtml(rt.name)}</div>
                  <div class="small muted">${(rt.exercises || []).length === 1 ? t('exerciseCountOne') : t('exercisesCount', { n: (rt.exercises || []).length })}${lastDone ? ` · Last done ${formatDateShort(lastDone.startedAt)}` : ''}</div>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-start-routine="${escapeHtml(rt.id)}">${icon('play', { size: 14 })} ${t('start')}</button>
              </div>
              <div class="small muted" style="line-height:1.4;">
                ${escapeHtml(exNames.join(' · '))}${moreCount > 0 ? ` +${moreCount}` : ''}
              </div>
              <div class="row" style="padding-top:4px;border-top:1px solid var(--border);">
                <button type="button" class="btn btn-xs btn-ghost" data-edit-routine="${escapeHtml(rt.id)}">${icon('edit', { size: 14 })} ${t('edit')}</button>
                <button type="button" class="btn btn-xs btn-ghost" data-dup-routine="${escapeHtml(rt.id)}">${icon('copy', { size: 14 })} ${t('duplicate')}</button>
                <button type="button" class="btn btn-xs btn-ghost" style="color:var(--danger);margin-inline-start:auto;" data-del-routine="${escapeHtml(rt.id)}">${icon('trash', { size: 14 })} ${t('delete')}</button>
              </div>
            </div>
          `;
        })
        .join('')
    : `
      <div class="card" style="text-align:center;padding:18px 14px;">
        <div style="font-weight:700;margin-bottom:4px;">${t('noRoutinesYet')}</div>
        <div class="small muted" style="margin-bottom:12px;">${t('noRoutinesDesc')}</div>
        <button type="button" class="btn btn-soft btn-sm" id="empty-new-routine">${icon('plus', { size: 15 })} ${t('createFirstRoutine')}</button>
      </div>
    `;

  const sortedPlans = [...CURATED_PLANS]
    .filter((plan) => {
      if (planFilter === 'beginner') return plan.level === 'beginner';
      if (planFilter === 'intermediate') return plan.level === 'intermediate';
      if (planFilter === 'home') {
        return ['plan-home-bodyweight', 'plan-dumbbell-only', 'plan-cardio-mobility'].includes(plan.id);
      }
      return true;
    })
    .sort((a, b) => {
      if (!beginner) return 0;
      return (a.level === 'beginner' ? 0 : 1) - (b.level === 'beginner' ? 0 : 1);
    });

  const plansHtml = sortedPlans
    .map((plan) => {
      const diff = DIFFICULTY_MAP[plan.level] || DIFFICULTY_MAP.beginner;
      return `
        <div class="card plan-card">
          <div class="row-between">
            <h3 class="plan-card-title">${escapeHtml(plan.name)}</h3>
            <span class="badge ${plan.level === 'beginner' ? 'badge-success' : 'badge-warning'}">${escapeHtml(t(`diff_${plan.level}`) || diff.label)}</span>
          </div>
          <div class="row-wrap">
            <span class="badge">${escapeHtml(plan.daysPerWeek)}</span>
            <span class="badge">${icon('clock', { size: 12 })} ${escapeHtml(plan.duration)}</span>
            <span class="badge">${plan.workouts.length} ${plan.workouts.length === 1 ? 'workout' : 'days'}</span>
          </div>
          <p class="plan-card-desc">${escapeHtml(plan.description)}</p>
          <div class="stack-sm" style="margin-top:4px;">
            ${plan.workouts
              .map(
                (wk) => `
                <div class="row-between" style="padding:8px 10px;background:var(--bg-surface-2);border-radius:var(--radius-sm);">
                  <div class="grow" style="min-width:0;">
                    <div style="font-weight:700;font-size:0.88rem;">${escapeHtml(wk.name)}</div>
                    <div class="muted" style="font-size:0.74rem;">${wk.exercises.length === 1 ? t('exerciseCountOne') : t('exercisesCount', { n: wk.exercises.length })}</div>
                  </div>
                  <div class="row" style="gap:6px;">
                    <button type="button" class="btn btn-xs btn-secondary" data-preview-plan="${escapeHtml(plan.id)}" data-preview-wk="${escapeHtml(wk.id)}">${t('view')}</button>
                    <button type="button" class="btn btn-xs btn-primary" data-start-plan="${escapeHtml(plan.id)}" data-start-wk="${escapeHtml(wk.id)}">${t('start')}</button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="stack-md">
      ${activeBannerHtml}

      <div class="stats-strip" aria-label="${t('weeklySummary')}">
        <div class="stat-tile">
          <div class="stat-value mono">${streak.thisWeekCount}<span class="muted" style="font-size:0.85rem;">/${streak.weeklyGoal}</span></div>
          <div class="stat-label">${t('thisWeek')}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">${streak.weekStreak} <span style="font-size:0.8rem;color:var(--warning);">${t('wkUnit')}</span></div>
          <div class="stat-label">${t('streak')}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">${streak.totalWorkouts}</div>
          <div class="stat-label">${t('workouts')}</div>
        </div>
      </div>

      ${beginnerBannerHtml}
      ${weeklySummaryHtml}

      <div class="row">
        <button type="button" class="btn btn-primary grow" id="home-start-empty">${icon('plus', { size: 18 })} ${t('startEmptyWorkout')}</button>
        <button type="button" class="btn btn-secondary" id="home-new-routine">${icon('edit', { size: 17 })} ${t('routineBtn')}</button>
      </div>

      <div class="section-head">
        <h2 class="section-title">${t('myRoutines', { n: store.routines.length })}</h2>
        <button type="button" class="btn btn-xs btn-soft" id="home-add-routine-link">${icon('plus', { size: 14 })} ${t('newBtn')}</button>
      </div>
      <div class="stack-sm">${routinesHtml}</div>

      <div class="section-head">
        <h2 class="section-title">${t('starterPlans')}</h2>
      </div>
      <div class="chip-bar" role="group" aria-label="Filter curated plans">
        <button type="button" class="chip ${planFilter === 'all' ? 'active' : ''}" aria-pressed="${planFilter === 'all'}" data-plan-filter="all">${t('allLevels')} (${CURATED_PLANS.length})</button>
        <button type="button" class="chip ${planFilter === 'beginner' ? 'active' : ''}" aria-pressed="${planFilter === 'beginner'}" data-plan-filter="beginner">${t('diff_beginner')}</button>
        <button type="button" class="chip ${planFilter === 'intermediate' ? 'active' : ''}" aria-pressed="${planFilter === 'intermediate'}" data-plan-filter="intermediate">${t('diff_intermediate')}</button>
        <button type="button" class="chip ${planFilter === 'home' ? 'active' : ''}" aria-pressed="${planFilter === 'home'}" data-plan-filter="home">Home / Dumbbell</button>
      </div>
      <div class="stack-md">${plansHtml}</div>
    </div>
  `;

  const startSafely = async (fn) => {
    if (store.activeWorkout) {
      const replace = await confirmDialog({
        title: 'Workout Already In Progress',
        message: `You already have "${store.activeWorkout.name}" active. Replace it with a new workout, or keep your current session?`,
        confirmLabel: 'Start New',
        cancelLabel: 'Keep Current',
        danger: true,
      });
      if (!replace) {
        navigate('workout');
        return;
      }
    }
    await fn();
    navigate('workout');
  };

  container.querySelector('#home-resume-btn')?.addEventListener('click', () => navigate('workout'));

  container.querySelector('#home-quick-beginner-start')?.addEventListener('click', () => {
    const starterWk = CURATED_PLANS[0]?.workouts?.[0];
    if (starterWk) startSafely(() => store.startWorkoutFromTemplate(starterWk));
  });

  container.querySelector('#home-start-empty')?.addEventListener('click', () => {
    startSafely(() => store.startEmptyWorkout('Quick Workout'));
  });

  const openNewRoutine = () => navigate('routine-editor', { routineId: null });
  container.querySelector('#home-new-routine')?.addEventListener('click', openNewRoutine);
  container.querySelector('#home-add-routine-link')?.addEventListener('click', openNewRoutine);
  container.querySelector('#empty-new-routine')?.addEventListener('click', openNewRoutine);

  container.querySelector('#home-open-glossary')?.addEventListener('click', openBeginnerGlossaryModal);

  container.querySelectorAll('[data-plan-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      planFilter = chip.dataset.planFilter;
      renderHomeView(container, { navigate });
    });
  });

  container.querySelectorAll('[data-start-routine]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rt = store.routines.find((r) => r.id === btn.dataset.startRoutine);
      if (!rt) return;
      startSafely(() => store.startWorkoutFromTemplate(rt, { routineId: rt.id }));
    });
  });

  container.querySelectorAll('[data-edit-routine]').forEach((btn) => {
    btn.addEventListener('click', () => navigate('routine-editor', { routineId: btn.dataset.editRoutine }));
  });

  container.querySelectorAll('[data-dup-routine]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const rt = store.routines.find((r) => r.id === btn.dataset.dupRoutine);
      if (!rt) return;
      await store.saveRoutine({
        ...deepClone(rt),
        id: generateId('rt'),
        name: `${rt.name} (Copy)`,
      });
      showToast('Routine duplicated', { type: 'success' });
      renderHomeView(container, { navigate });
    });
  });

  container.querySelectorAll('[data-del-routine]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const rt = store.routines.find((r) => r.id === btn.dataset.delRoutine);
      if (!rt) return;
      const ok = await confirmDialog({
        title: 'Delete Routine?',
        message: `Delete "${rt.name}"? Your past workout history will not be affected.`,
        confirmLabel: 'Delete',
        danger: true,
      });
      if (ok) {
        await store.deleteRoutine(rt.id);
        showToast('Routine deleted');
        renderHomeView(container, { navigate });
      }
    });
  });

  container.querySelectorAll('[data-start-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = CURATED_PLANS.find((p) => p.id === btn.dataset.startPlan);
      const wk = plan?.workouts.find((w) => w.id === btn.dataset.startWk);
      if (!wk) return;
      startSafely(() => store.startWorkoutFromTemplate(wk));
    });
  });

  container.querySelectorAll('[data-preview-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = CURATED_PLANS.find((p) => p.id === btn.dataset.previewPlan);
      const wk = plan?.workouts.find((w) => w.id === btn.dataset.previewWk);
      if (!wk) return;
      openPlanPreviewModal(plan, wk, {
        onStart: () => startSafely(() => store.startWorkoutFromTemplate(wk)),
        onCopy: async () => {
          await store.saveRoutine({
            name: wk.name,
            notes: `Copied from ${plan.name}`,
            exercises: wk.exercises.map((e) => ({ ...e })),
          });
          showToast(`Saved "${wk.name}" to My Routines`, { type: 'success' });
          renderHomeView(container, { navigate });
        },
      });
    });
  });
}

function openPlanPreviewModal(plan, wk, { onStart, onCopy }) {
  const rows = wk.exercises
    .map((item, idx) => {
      const meta = store.getExercise(item.exerciseId);
      const setsWord = item.sets === 1 ? 'set' : 'sets';
      return `
        <div class="ex-list-item" style="padding:10px 12px;">
          <span class="step-num">${idx + 1}</span>
          <div class="grow">
            <div class="ex-list-name" style="font-size:0.9rem;">${escapeHtml(meta?.name || item.exerciseId)}</div>
            <div class="ex-list-meta">${item.sets} ${setsWord} × ${escapeHtml(item.targetReps || '8–12')} · Rest ${formatDuration(item.restSeconds)} · ${escapeHtml(meta?.equipment || '')}</div>
          </div>
        </div>
      `;
    })
    .join('');

  openModal({
    title: wk.name,
    bodyHtml: `
      <div class="stack-md">
        <div class="small muted">${escapeHtml(plan.audience)}</div>
        <div class="stack-sm">${rows}</div>
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-copy-plan>${icon('copy', { size: 16 })} Save Routine</button>
      <button type="button" class="btn btn-primary grow" data-start-now>${icon('play', { size: 16 })} Start Workout</button>
    `,
    onMount({ footerEl, close }) {
      footerEl.querySelector('[data-copy-plan]')?.addEventListener('click', async () => {
        await onCopy();
        close();
      });
      footerEl.querySelector('[data-start-now]')?.addEventListener('click', () => {
        close();
        onStart();
      });
    },
  });
}

export function openBeginnerGlossaryModal() {
  openModal({
    title: 'Gym Terms Explained Simply',
    bodyHtml: `
      <div class="stack-sm">
        ${BEGINNER_GLOSSARY.map(
          (g) => `
          <div class="glossary-item">
            <div style="font-weight:800;color:var(--accent);">${escapeHtml(g.term)}</div>
            <div style="font-weight:600;font-size:0.88rem;margin-top:2px;">${escapeHtml(g.short)}</div>
            <div class="small muted" style="margin-top:2px;">${escapeHtml(g.detail)}</div>
          </div>
        `
        ).join('')}
      </div>
    `,
    footerHtml: `<button type="button" class="btn btn-primary btn-block" data-close-glossary>Got It</button>`,
    onMount({ footerEl, close }) {
      footerEl.querySelector('[data-close-glossary]')?.addEventListener('click', close);
    },
  });
}
