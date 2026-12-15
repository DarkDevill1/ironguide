/**
 * Active Workout Logger (and Past Workout Editor) — Strong & Hevy caliber.
 */

import { store, generateId, deepClone } from '../state/store.js';
import { SET_TYPES, SET_TYPE_MAP, TRACKING_TYPE_MAP } from '../data/taxonomy.js';
import {
  getWorkoutStats,
  getPreviousExercisePerformance,
  formatSetCompact,
  computeAllPersonalRecords,
  computeWorkoutSetPRBadges,
  countWorkoutPRs,
  getProgressiveOverloadCue,
} from '../services/analytics.js';
import {
  kgToDisplay,
  displayToKg,
  kmToDisplay,
  displayToKm,
  kmToShortDisplay,
  shortDisplayToKm,
  weightLabel,
  distanceLabel,
  shortDistanceLabel,
  formatWeight,
  formatVolume,
  formatDuration,
  formatDurationHuman,
  parseDurationInput,
} from '../services/units.js';
import { restTimer } from '../services/timer.js';
import { wakeLock } from '../services/wakeLock.js';
import { buildWorkoutSummaryText } from '../services/backup.js';
import { t, localizeExerciseName } from '../services/i18n.js';
import { icon } from '../components/icons.js';
import { openModal, confirmDialog } from '../components/modal.js';
import { openExerciseDetail } from '../components/exerciseDetail.js';
import { openExercisePicker } from '../components/exercisePicker.js';
import { openRestPresetModal } from '../components/restTimerBar.js';
import { openPlateCalculatorModal, openWarmupCalculatorModal } from '../components/calculatorsModal.js';
import { openStopwatchModal } from '../components/stopwatchModal.js';
import { openBeginnerGlossaryModal } from './homeView.js';
import { escapeHtml, showToast } from '../components/toast.js';

let elapsedInterval = null;
let activeSessionToken = 0;

export function cleanupWorkoutView() {
  activeSessionToken += 1;
  if (elapsedInterval) {
    clearInterval(elapsedInterval);
    elapsedInterval = null;
  }
  wakeLock.release();
  if (store.activeWorkout) {
    store.saveActiveWorkoutNow().catch(() => {});
  }
}

function formatTargetLabel(targetReps, trackingType) {
  if (!targetReps) return '';
  const str = String(targetReps).trim();
  if (!str) return '';
  if (/(reps|sec|min|\bs\b|\/)/i.test(str)) return str;
  if (trackingType === 'time' || trackingType === 'distance_time' || trackingType === 'weight_distance') {
    return str;
  }
  return `${str} reps`;
}

function parseTargetDurationSeconds(str) {
  if (!str) return 45;
  const raw = String(str).trim();
  const colonMatch = raw.match(/(\d+:\d{1,2})/);
  if (colonMatch) return parseDurationInput(colonMatch[1]) || 45;
  const numMatch = raw.match(/(\d+)/);
  if (!numMatch) return 45;
  const val = parseInt(numMatch[1], 10);
  if (/min/i.test(raw)) return Math.min(3600, val * 60);
  return Math.max(5, val);
}

function getWorkingOrdinal(sets, sIdx) {
  const target = sets?.[sIdx];
  if (!target || target.type === 'warmup') return null;
  let ord = 0;
  for (let i = 0; i < sIdx; i++) {
    if (sets[i]?.type !== 'warmup') ord += 1;
  }
  return ord;
}

export function renderWorkoutView(container, { navigate, editWorkoutId = null }) {
  cleanupWorkoutView();
  const sessionToken = ++activeSessionToken;

  const isEditingPast = Boolean(editWorkoutId);
  const sourceWorkout = isEditingPast
    ? store.workouts.find((w) => w.id === editWorkoutId)
    : store.activeWorkout;
  let workout = isEditingPast && sourceWorkout ? deepClone(sourceWorkout) : sourceWorkout;

  if (!workout) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">${icon('dumbbell', { size: 26 })}</div>
        <h3>${t('noActiveWorkout')}</h3>
        <p>${t('noActiveWorkoutDesc')}</p>
        <div class="row" style="justify-content:center;">
          <button type="button" class="btn btn-primary" id="wk-empty-start">${icon('plus', { size: 17 })} ${t('startEmptyWorkout')}</button>
          <button type="button" class="btn btn-secondary" id="wk-go-home">${t('browsePlans')}</button>
        </div>
      </div>
    `;
    container.querySelector('#wk-empty-start')?.addEventListener('click', async () => {
      await store.startEmptyWorkout('Quick Workout');
      renderWorkoutView(container, { navigate });
    });
    container.querySelector('#wk-go-home')?.addEventListener('click', () => navigate('home'));
    return;
  }

  const unit = store.settings.unit || 'kg';
  const beginner = store.settings.beginnerMode;
  const historicalPRs = computeAllPersonalRecords(store.workouts, isEditingPast ? workout.id : null, store.exerciseLookup);
  const prevCache = new Map();
  const getPrevCached = (exerciseId) => {
    if (!prevCache.has(exerciseId)) {
      prevCache.set(exerciseId, getPreviousExercisePerformance(store.workouts, exerciseId, isEditingPast ? workout.id : null));
    }
    return prevCache.get(exerciseId);
  };
  let finishing = false;
  let coachDismissed = localStorage.getItem('ironguide_first_wk_coach_dismissed') === '1';

  const persist = () => {
    if (!isEditingPast) {
      store.activeWorkout = workout;
      store.scheduleActiveWorkoutSave();
    }
    updateTopBarMetrics();
  };

  const updateTopBarMetrics = () => {
    const stats = getWorkoutStats(workout);
    const volEl = container.querySelector('#wk-stat-volume');
    const setsEl = container.querySelector('#wk-stat-sets');
    if (volEl) volEl.textContent = formatVolume(stats.totalVolume, unit);
    if (setsEl) setsEl.textContent = String(stats.completedSets);
  };

  const renderAll = (restoreFocusKey = null) => {
    if (sessionToken !== activeSessionToken) return;
    const stats = getWorkoutStats(workout);
    const elapsedSec = isEditingPast
      ? workout.durationSeconds || 0
      : Math.max(0, Math.round((Date.now() - (workout.startedAt || Date.now())) / 1000));
    const prBadgeMap = computeWorkoutSetPRBadges(workout, historicalPRs, store.exerciseLookup);

    const showFirstCoach = !isEditingPast && beginner && store.workouts.length === 0 && !coachDismissed;
    const coachHtml = showFirstCoach
      ? `
        <div class="beginner-banner stack-sm" role="region" aria-label="${t('firstWorkoutGuideTitle')}">
          <div class="row-between">
            <strong>${t('firstWorkoutGuideTitle')}</strong>
            <div class="row" style="gap:4px;">
              <button type="button" class="btn btn-xs btn-secondary" id="wk-open-glossary">${t('glossary')}</button>
              <button type="button" class="icon-btn" style="width:32px;height:32px;min-width:32px;min-height:32px;" id="wk-dismiss-coach" aria-label="Dismiss quick guide">${icon('x', { size: 15 })}</button>
            </div>
          </div>
          <div class="small muted" style="line-height:1.45;">
            ${t('firstWorkoutGuideBody')}
          </div>
        </div>
      `
      : '';

    const exercisesHtml =
      workout.exercises.length === 0
        ? `
          <div class="card empty-state" style="padding:28px 16px;">
            <h3>Add your first exercise</h3>
            <p>${beginner ? 'Tap "Add Exercise" below — beginner-friendly exercises are shown first with clear form guides.' : 'Search 340+ exercises or create your own custom movement.'}</p>
          </div>
        `
        : workout.exercises
            .map((ex, exIdx) => renderExerciseCard(ex, exIdx, getPrevCached(ex.exerciseId), prBadgeMap, unit, beginner, isEditingPast))
            .join('');

    container.innerHTML = `
      <div class="stack-md">
        <div class="card stack-sm" style="padding:12px;">
          <div class="row">
            <input type="text" class="input grow" id="wk-title-input" value="${escapeHtml(workout.name)}" placeholder="Workout Name" aria-label="Workout name" style="font-weight:800;font-size:1.05rem;min-height:42px;" />
            <button type="button" class="btn btn-primary btn-sm" id="wk-finish-btn">${icon('check', { size: 16 })} ${isEditingPast ? t('save') : t('finish')}</button>
          </div>
          <input type="text" class="input" id="wk-note-input" value="${escapeHtml(workout.note || '')}" placeholder="${t('workoutNotePlaceholder')}" aria-label="Workout note" style="min-height:38px;font-size:0.86rem;" />
        </div>

        <div class="workout-topbar" aria-label="Workout metrics">
          <div>
            <div class="workout-metric-label">${t('duration')}</div>
            <div class="workout-metric-val mono" id="wk-stat-duration">${formatDuration(elapsedSec)}</div>
          </div>
          <div>
            <div class="workout-metric-label">${t('volume')}</div>
            <div class="workout-metric-val mono" id="wk-stat-volume">${formatVolume(stats.totalVolume, unit)}</div>
          </div>
          <div>
            <div class="workout-metric-label">${t('setsDone')}</div>
            <div class="workout-metric-val mono" id="wk-stat-sets">${stats.completedSets}</div>
          </div>
        </div>

        ${coachHtml}

        <div class="stack-md" id="wk-exercises-list">
          ${exercisesHtml}
        </div>

        <button type="button" class="btn btn-soft btn-block" id="wk-add-exercise-btn">${icon('plus', { size: 18 })} ${t('addExercise')}</button>

        <div class="row" style="margin-top:4px;">
          <button type="button" class="btn btn-secondary btn-sm grow" id="wk-manual-timer-btn">${icon('clock', { size: 15 })} ${t('restBtn')}</button>
          <button type="button" class="btn btn-secondary btn-sm grow" id="wk-plate-calc-btn">${icon('dumbbell', { size: 15 })} ${t('platesBtn')}</button>
          <button type="button" class="btn btn-danger btn-sm grow" id="wk-discard-btn">${icon('trash', { size: 15 })} ${isEditingPast ? t('cancel') : t('discardBtn')}</button>
        </div>
      </div>
    `;

    bindEvents();

    if (restoreFocusKey) {
      const target = container.querySelector(`[data-focus-key="${CSS.escape(restoreFocusKey)}"]`);
      if (target) target.focus();
    }
  };

  const bindEvents = () => {
    container.querySelector('#wk-open-glossary')?.addEventListener('click', openBeginnerGlossaryModal);
    container.querySelector('#wk-dismiss-coach')?.addEventListener('click', () => {
      coachDismissed = true;
      localStorage.setItem('ironguide_first_wk_coach_dismissed', '1');
      renderAll();
    });

    container.querySelector('#wk-title-input')?.addEventListener('input', (e) => {
      workout.name = e.target.value;
      persist();
    });

    container.querySelector('#wk-note-input')?.addEventListener('input', (e) => {
      workout.note = e.target.value;
      persist();
    });

    container.querySelector('#wk-manual-timer-btn')?.addEventListener('click', () => {
      openRestPresetModal({ currentSeconds: store.settings.defaultRestSeconds || 90 });
    });

    container.querySelector('#wk-plate-calc-btn')?.addEventListener('click', () => {
      openPlateCalculatorModal();
    });

    container.querySelector('#wk-add-exercise-btn')?.addEventListener('click', () => {
      openExercisePicker({
        title: 'Add Exercises to Workout',
        multi: true,
        onSelect(ids) {
          for (const exId of ids) {
            workout.exercises.push(createWorkoutExerciseEntry(exId, isEditingPast ? workout.id : null));
          }
          persist();
          renderAll();
        },
      });
    });

    container.querySelector('#wk-discard-btn')?.addEventListener('click', async () => {
      if (isEditingPast) {
        navigate('history');
        return;
      }
      const ok = await confirmDialog({
        title: 'Discard Workout?',
        message: 'All unsaved sets in this active workout will be permanently removed.',
        confirmLabel: 'Discard',
        danger: true,
      });
      if (ok) {
        cleanupWorkoutView();
        await store.discardActiveWorkout();
        showToast('Workout discarded');
        navigate('home');
      }
    });

    container.querySelector('#wk-finish-btn')?.addEventListener('click', async (e) => {
      if (finishing) return;
      const btn = e.currentTarget;

      if (isEditingPast) {
        finishing = true;
        btn.disabled = true;
        try {
          await store.saveWorkoutEdit(workout);
          showToast('Workout changes saved', { type: 'success' });
          navigate('history');
        } catch {
          showToast('Could not save workout changes.', { type: 'error' });
          finishing = false;
          btn.disabled = false;
        }
        return;
      }

      const stats = getWorkoutStats(workout);
      if (workout.exercises.length === 0) {
        showToast('Add at least one exercise before finishing.', { type: 'error' });
        return;
      }

      const uncheckedTouched = countUncheckedTouchedSets(workout);
      if (stats.completedSets === 0 && uncheckedTouched > 0) {
        const autoCheck = await confirmDialog({
          title: 'Mark Entered Sets as Completed?',
          message: `You entered numbers in ${uncheckedTouched} set${uncheckedTouched > 1 ? 's' : ''}, but didn't tap the checkmark yet. Mark them completed and save your workout?`,
          confirmLabel: 'Complete & Save',
          cancelLabel: 'Go Back',
        });
        if (!autoCheck) return;
        markTouchedSetsCompleted(workout);
      } else if (stats.completedSets === 0) {
        const proceed = await confirmDialog({
          title: 'No Completed Sets Yet',
          message: 'Tap the checkmark next to each set as you finish it. Save this workout anyway?',
          confirmLabel: 'Save Anyway',
          cancelLabel: 'Keep Logging',
        });
        if (!proceed) return;
      }

      finishing = true;
      btn.disabled = true;
      try {
        store.activeWorkout = workout;
        const saved = await store.finishActiveWorkout();
        if (!saved) {
          finishing = false;
          btn.disabled = false;
          return;
        }
        cleanupWorkoutView();
        openWorkoutSummaryModal(saved, {
          onDone: (dest) => navigate(dest || 'history'),
        });
      } catch {
        showToast('Could not save workout. Please try again.', { type: 'error' });
        finishing = false;
        btn.disabled = false;
      }
    });

    container.querySelectorAll('[data-apply-overload]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.applyOverload);
        const suggestedKg = Number(btn.dataset.suggestedKg);
        const ex = workout.exercises[exIdx];
        if (!ex || !Number.isFinite(suggestedKg) || suggestedKg <= 0) return;
        let updated = 0;
        for (const s of ex.sets || []) {
          if (!s.completed && s.type !== 'warmup') {
            s.weight = suggestedKg;
            s.touched = true;
            updated++;
          }
        }
        if (updated > 0) {
          persist();
          renderAll();
          showToast(`Applied ${formatWeight(suggestedKg, unit)} to ${updated} working set${updated === 1 ? '' : 's'}!`, { type: 'success' });
        }
      });
    });

    // Per-exercise events
    container.querySelectorAll('[data-ex-guide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.exGuide);
        const ex = workout.exercises[exIdx];
        if (!ex) return;
        openExerciseDetail(ex.exerciseId, {
          onSwap(newExId) {
            swapExerciseInWorkout(workout, exIdx, newExId, isEditingPast ? workout.id : null);
            persist();
            renderAll();
            showToast(`Swapped to ${store.getExercise(newExId)?.name || newExId}`, { type: 'success' });
          },
        });
      });
    });

    container.querySelectorAll('[data-ex-rest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.exRest);
        const ex = workout.exercises[exIdx];
        if (!ex) return;
        openRestPresetModal({
          title: `Rest Timer — ${localizeExerciseName(ex)}`,
          currentSeconds: ex.restSeconds || 90,
          async onSelect(sec) {
            ex.restSeconds = sec;
            await store.updateExercisePref(ex.exerciseId, { restSeconds: sec });
            persist();
            renderAll();
            showToast(`Rest set to ${formatDuration(sec)} for ${localizeExerciseName(ex)}`);
          },
        });
      });
    });

    container.querySelectorAll('[data-ex-menu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.exMenu);
        openExerciseOptionsModal(workout, exIdx, {
          isEditingPast,
          onChanged: () => {
            persist();
            renderAll();
          },
        });
      });
    });

    container.querySelectorAll('[data-ex-note]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const exIdx = Number(inp.dataset.exNote);
        if (workout.exercises[exIdx]) {
          workout.exercises[exIdx].note = inp.value;
          persist();
        }
      });
    });

    container.querySelectorAll('[data-add-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.addSet);
        const ex = workout.exercises[exIdx];
        if (!ex) return;
        const last = ex.sets[ex.sets.length - 1];
        ex.sets.push({
          id: generateId('set'),
          type: 'normal',
          weight: last?.weight ?? '',
          reps: last?.reps ?? '',
          duration: last?.duration ?? '',
          distance: last?.distance ?? '',
          completed: false,
          touched: false,
        });
        persist();
        renderAll(`add-set-${exIdx}`);
      });
    });

    container.querySelectorAll('[data-add-warmup]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.addWarmup);
        const ex = workout.exercises[exIdx];
        if (!ex) return;
        const firstWorking = ex.sets.find((s) => s.type !== 'warmup' && Number(s.weight) > 0);
        let suggestedKg = '';
        if (firstWorking) {
          const workingDisplay = Number(kgToDisplay(firstWorking.weight, unit)) || 0;
          const step = unit === 'lb' ? 5 : 2.5;
          const halfDisplay = Math.max(step, Math.round((workingDisplay * 0.5) / step) * step);
          suggestedKg = displayToKg(halfDisplay, unit);
        }
        ex.sets.unshift({
          id: generateId('set'),
          type: 'warmup',
          weight: suggestedKg,
          reps: 8,
          duration: '',
          distance: '',
          completed: false,
          touched: false,
        });
        persist();
        renderAll();
        showToast('Added a light warm-up set (W) at the top');
      });
    });

    container.querySelectorAll('[data-hold-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.holdTimer);
        const ex = workout.exercises[exIdx];
        if (!ex) return;
        let nextSet = ex.sets.find((s) => !s.completed);
        const parsedTarget = parseTargetDurationSeconds(ex.targetReps);
        openStopwatchModal({
          exerciseName: localizeExerciseName(ex),
          targetSeconds: parsedTarget,
          onLogSeconds(sec) {
            if (!nextSet) {
              nextSet = {
                id: generateId('set'),
                type: 'normal',
                weight: '',
                reps: '',
                duration: '',
                distance: '',
                completed: false,
                touched: true,
              };
              ex.sets.push(nextSet);
            }
            nextSet.duration = sec;
            nextSet.completed = true;
            nextSet.touched = true;
            persist();
            if (!isEditingPast && nextSet.type !== 'warmup' && store.settings.autoStartRest) {
              restTimer.start(ex.restSeconds || store.getExerciseRestSeconds(ex.exerciseId), {
                exerciseId: ex.exerciseId,
                exerciseName: localizeExerciseName(ex),
              });
            }
            renderAll();
            showToast(`Logged ${formatDuration(sec)} for ${localizeExerciseName(ex)}`, { type: 'success' });
          },
        });
      });
    });

    const deleteSetAt = (exIdx, setIdx) => {
      const ex = workout.exercises[exIdx];
      if (!ex || ex.sets.length <= 1) {
        showToast('Use the exercise menu to remove the exercise itself.');
        return;
      }
      const removed = ex.sets.splice(setIdx, 1)[0];
      persist();
      renderAll();
      showToast('Set removed', {
        actionLabel: 'Undo',
        onAction() {
          // Guard against resurrecting a finished or discarded workout!
          if (sessionToken !== activeSessionToken) return;
          if (!isEditingPast && store.activeWorkout !== workout) return;
          if (!workout.exercises[exIdx]) return;
          workout.exercises[exIdx].sets.splice(setIdx, 0, removed);
          persist();
          renderAll();
        },
      });
    };

    container.querySelectorAll('[data-del-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        deleteSetAt(Number(btn.dataset.exIdx), Number(btn.dataset.delSet));
      });
    });

    // Friendly Set Type Picker modal (Normal / Warm-up / Drop / Failure + Delete This Set)
    container.querySelectorAll('[data-set-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.exIdx);
        const setIdx = Number(btn.dataset.setType);
        const ex = workout.exercises[exIdx];
        const set = ex?.sets[setIdx];
        if (!set) return;
        openSetTypePickerModal(set, {
          canDelete: ex.sets.length > 1,
          onSelectType(nextType) {
            set.type = nextType;
            persist();
            renderAll(`type-${exIdx}-${setIdx}`);
          },
          onDelete() {
            deleteSetAt(exIdx, setIdx);
          },
        });
      });
    });

    // Quick-fill from Previous pill (aligns by working-set ordinal so warm-ups never shift indices)
    container.querySelectorAll('[data-fill-prev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.exIdx);
        const setIdx = Number(btn.dataset.fillPrev);
        const ex = workout.exercises[exIdx];
        const set = ex?.sets[setIdx];
        const workingOrd = getWorkingOrdinal(ex?.sets, setIdx);
        if (!set || workingOrd === null) return;
        const prev = getPrevCached(ex.exerciseId);
        const prevWorking = (prev?.sets || []).filter((s) => s.type !== 'warmup');
        const prevSet = (prevWorking.length > 0 ? prevWorking : prev?.sets || [])[workingOrd];
        if (!prevSet) return;
        if (prevSet.weight !== undefined) set.weight = prevSet.weight;
        if (prevSet.reps !== undefined) set.reps = prevSet.reps;
        if (prevSet.duration !== undefined) set.duration = prevSet.duration;
        if (prevSet.distance !== undefined) set.distance = prevSet.distance;
        set.touched = true;
        persist();
        renderAll(`check-${exIdx}-${setIdx}`);
      });
    });

    const syncPRBadgesInPlace = () => {
      const updatedPRs = computeWorkoutSetPRBadges(workout, historicalPRs, store.exerciseLookup);
      container.querySelectorAll('[data-pr-slot]').forEach((slot) => {
        const badges = updatedPRs.get(slot.dataset.prSlot) || [];
        slot.innerHTML = badges
          .map((p) => `<span class="badge badge-gold">${icon('trophy', { size: 11 })} ${escapeHtml(p.label)}</span>`)
          .join('');
        slot.style.display = badges.length > 0 ? 'flex' : 'none';
      });
    };

    // Set inputs
    container.querySelectorAll('[data-set-field]').forEach((inp) => {
      const handleUpdate = (isFinalChange) => {
        const exIdx = Number(inp.dataset.exIdx);
        const setIdx = Number(inp.dataset.setIdx);
        const field = inp.dataset.setField;
        const ex = workout.exercises[exIdx];
        const set = ex?.sets[setIdx];
        if (!set) return;
        const meta = store.getExercise(ex.exerciseId);
        const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
        const raw = inp.value.trim();
        set.touched = true;

        if (field === 'weight') {
          if (raw === '') {
            set.weight = '';
          } else {
            const num = Number(raw);
            if (Number.isFinite(num)) {
              const clamped = Math.max(0, num);
              set.weight = displayToKg(clamped, unit);
              if (isFinalChange && num < 0) inp.value = '0';
            }
          }
        } else if (field === 'reps') {
          if (raw === '') {
            set.reps = '';
          } else {
            const parsed = Math.max(0, parseInt(raw, 10) || 0);
            set.reps = parsed;
            if (isFinalChange && Number(raw) < 0) inp.value = '0';
          }
        } else if (field === 'distance') {
          if (raw === '') {
            set.distance = '';
          } else {
            const num = Number(raw);
            if (Number.isFinite(num)) {
              const clamped = Math.max(0, num);
              set.distance = trackingType === 'weight_distance' ? shortDisplayToKm(clamped, unit) : displayToKm(clamped, unit);
              if (isFinalChange && num < 0) inp.value = '0';
            }
          }
        } else if (field === 'duration') {
          if (raw === '') {
            set.duration = '';
          } else {
            const parsed = parseDurationInput(raw);
            if (parsed !== null) {
              set.duration = parsed;
              if (isFinalChange) inp.value = formatDuration(parsed);
            } else if (isFinalChange) {
              inp.value = set.duration ? formatDuration(set.duration) : '';
            }
          }
        }

        persist();
        // Update PR badges in-place so blurring an edited completed set never wipes DOM or swallows the next tap!
        if (set.completed) {
          syncPRBadgesInPlace();
        }
      };

      inp.addEventListener('input', () => handleUpdate(false));
      inp.addEventListener('change', () => handleUpdate(true));
    });

    // RPE selector (when optional Track RPE setting is enabled)
    container.querySelectorAll('[data-set-rpe]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const exIdx = Number(sel.dataset.exIdx);
        const setIdx = Number(sel.dataset.setRpe);
        const set = workout.exercises[exIdx]?.sets[setIdx];
        if (!set) return;
        set.rpe = sel.value === '' ? '' : Number(sel.value);
        set.touched = true;
        persist();
      });
    });

    // Complete set checkmark
    container.querySelectorAll('[data-set-check]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.exIdx);
        const setIdx = Number(btn.dataset.setCheck);
        const ex = workout.exercises[exIdx];
        const set = ex?.sets[setIdx];
        if (!set) return;

        const meta = store.getExercise(ex.exerciseId);
        const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
        const tracking = TRACKING_TYPE_MAP[trackingType] || TRACKING_TYPE_MAP.weight_reps;

        if (!set.completed) {
          const workingOrd = getWorkingOrdinal(ex.sets, setIdx);
          if (workingOrd !== null) {
            const prev = getPrevCached(ex.exerciseId);
            const prevWorking = (prev?.sets || []).filter((s) => s.type !== 'warmup');
            const prevSet = (prevWorking.length > 0 ? prevWorking : prev?.sets || [])[workingOrd];
            if (prevSet) {
              if (tracking.fields.includes('weight') && (set.weight === '' || set.weight === null)) set.weight = prevSet.weight ?? '';
              if (tracking.fields.includes('reps') && (set.reps === '' || set.reps === null)) set.reps = prevSet.reps ?? '';
              if (tracking.fields.includes('duration') && (set.duration === '' || set.duration === null)) set.duration = prevSet.duration ?? '';
              if (tracking.fields.includes('distance') && (set.distance === '' || set.distance === null)) set.distance = prevSet.distance ?? '';
            }
          }
        }

        set.completed = !set.completed;
        set.touched = true;
        persist();

        if (!isEditingPast && set.completed && set.type !== 'warmup' && store.settings.autoStartRest) {
          restTimer.start(ex.restSeconds || store.getExerciseRestSeconds(ex.exerciseId), {
            exerciseId: ex.exerciseId,
            exerciseName: localizeExerciseName(ex),
          });
        }

        if (set.completed) {
          const updatedPRs = computeWorkoutSetPRBadges(workout, historicalPRs, store.exerciseLookup);
          const setBadges = updatedPRs.get(set.id) || [];
          if (setBadges.length > 0) {
            showToast(`New ${setBadges.map((p) => p.label).join(' & ')} on ${localizeExerciseName(ex)}!`, { type: 'success' });
          }
        }

        renderAll(`check-${exIdx}-${setIdx}`);
      });
    });
  };

  renderAll();

  if (!isEditingPast) {
    if (store.settings.keepScreenAwake) {
      wakeLock.setActive(true);
    }
    elapsedInterval = setInterval(() => {
      const durEl = container.querySelector('#wk-stat-duration');
      if (!durEl || sessionToken !== activeSessionToken) {
        if (elapsedInterval) {
          clearInterval(elapsedInterval);
          elapsedInterval = null;
        }
        return;
      }
      const sec = Math.max(0, Math.round((Date.now() - (workout.startedAt || Date.now())) / 1000));
      durEl.textContent = formatDuration(sec);
    }, 1000);
  }
}

function renderExerciseCard(ex, exIdx, prev, prBadgeMap, unit, beginner, isEditingPast) {
  const meta = store.getExercise(ex.exerciseId);
  const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
  const tracking = TRACKING_TYPE_MAP[trackingType] || TRACKING_TYPE_MAP.weight_reps;
  const prevWorking = (prev?.sets || []).filter((s) => s.type !== 'warmup');
  const prevSetsList = prevWorking.length > 0 ? prevWorking : prev?.sets || [];
  const hasPrev = prevSetsList.length > 0;
  const supersetClass = ex.supersetGroup ? `superset-${ex.supersetGroup.toLowerCase()}` : '';

  const fields = tracking.fields;
  const gridClass =
    fields.length === 1
      ? hasPrev
        ? 'set-grid-1'
        : 'set-grid-1-noprev'
      : hasPrev
      ? 'set-grid-2'
      : 'set-grid-2-noprev';

  const colLabels = fields.map((f) => {
    if (f === 'weight') {
      if (tracking.assisted) return `-${weightLabel(unit)}`;
      if (tracking.weightOptional) return `+${weightLabel(unit)}`;
      return weightLabel(unit);
    }
    if (f === 'reps') return t('repsCol');
    if (f === 'distance') return trackingType === 'weight_distance' ? shortDistanceLabel(unit) : distanceLabel(unit);
    if (f === 'duration') return t('timeCol');
    return f;
  });

  let normalCounter = 0;
  const rowsHtml = (ex.sets || [])
    .map((s, sIdx) => {
      let badgeLabel = '';
      if (s.type === 'warmup') badgeLabel = 'W';
      else if (s.type === 'dropset') badgeLabel = 'D';
      else if (s.type === 'failure') badgeLabel = 'F';
      else {
        normalCounter += 1;
        badgeLabel = String(normalCounter);
      }

      const typeLabel = SET_TYPE_MAP[s.type || 'normal']?.label || 'Normal Set';
      const workingOrd = getWorkingOrdinal(ex.sets, sIdx);
      const prevSet = workingOrd !== null ? prevSetsList[workingOrd] || null : null;
      const prevText = prevSet ? formatSetCompact(prevSet, trackingType, unit) : '—';
      const prs = s.completed ? prBadgeMap.get(s.id) || [] : [];

      const prevCellHtml = hasPrev
        ? prevSet
          ? `<button type="button" class="prev-pill clickable" data-ex-idx="${exIdx}" data-fill-prev="${sIdx}" aria-label="Copy previous set ${escapeHtml(prevText)}">${escapeHtml(prevText)}</button>`
          : `<span class="prev-pill muted" aria-hidden="true">—</span>`
        : '';

      const inputsHtml = fields
        .map((f) => {
          if (f === 'weight') {
            const val = s.weight === '' || s.weight === null || s.weight === undefined ? '' : kgToDisplay(s.weight, unit);
            const ph = prevSet?.weight ? String(kgToDisplay(prevSet.weight, unit)) : tracking.weightOptional ? '0' : '—';
            return `<input type="number" inputmode="decimal" step="any" min="0" class="set-input" value="${escapeHtml(val)}" placeholder="${escapeHtml(ph)}" data-ex-idx="${exIdx}" data-set-idx="${sIdx}" data-set-field="weight" aria-label="Set ${sIdx + 1} weight in ${weightLabel(unit)}" />`;
          }
          if (f === 'reps') {
            const val = s.reps === '' || s.reps === null || s.reps === undefined ? '' : s.reps;
            const ph = prevSet?.reps ? String(prevSet.reps) : '—';
            return `<input type="number" inputmode="numeric" step="1" min="0" class="set-input" value="${escapeHtml(val)}" placeholder="${escapeHtml(ph)}" data-ex-idx="${exIdx}" data-set-idx="${sIdx}" data-set-field="reps" aria-label="Set ${sIdx + 1} reps" />`;
          }
          if (f === 'distance') {
            const isShort = trackingType === 'weight_distance';
            const val =
              s.distance === '' || s.distance === null || s.distance === undefined
                ? ''
                : isShort
                ? kmToShortDisplay(s.distance, unit)
                : kmToDisplay(s.distance, unit);
            const ph = prevSet?.distance
              ? String(isShort ? kmToShortDisplay(prevSet.distance, unit) : kmToDisplay(prevSet.distance, unit))
              : isShort
              ? '25'
              : '—';
            return `<input type="number" inputmode="decimal" step="any" min="0" class="set-input" value="${escapeHtml(val)}" placeholder="${escapeHtml(ph)}" data-ex-idx="${exIdx}" data-set-idx="${sIdx}" data-set-field="distance" aria-label="Set ${sIdx + 1} distance in ${isShort ? shortDistanceLabel(unit) : distanceLabel(unit)}" />`;
          }
          if (f === 'duration') {
            const val = s.duration ? formatDuration(s.duration) : '';
            const ph = prevSet?.duration ? formatDuration(prevSet.duration) : '0:45';
            return `<input type="text" inputmode="text" class="set-input" value="${escapeHtml(val)}" placeholder="${escapeHtml(ph)}" data-ex-idx="${exIdx}" data-set-idx="${sIdx}" data-set-field="duration" aria-label="Set ${sIdx + 1} duration (mm:ss)" />`;
          }
          return '';
        })
        .join('');

      const rpeRowHtml =
        store.settings.trackRpe && s.type !== 'warmup'
          ? `<div class="row" style="padding-inline-start:44px;margin-top:4px;gap:6px;">
              <label class="small muted" for="rpe-${exIdx}-${sIdx}" style="font-size:0.74rem;font-weight:700;">RPE</label>
              <select id="rpe-${exIdx}-${sIdx}" class="select" style="width:auto;min-height:30px;padding:2px 8px;font-size:0.78rem;" data-ex-idx="${exIdx}" data-set-rpe="${sIdx}" aria-label="Set ${sIdx + 1} RPE">
                <option value="" ${!s.rpe ? 'selected' : ''}>—</option>
                ${[6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10]
                  .map((v) => `<option value="${v}" ${Number(s.rpe) === v ? 'selected' : ''}>${v}</option>`)
                  .join('')}
              </select>
            </div>`
          : '';

      return `
        <div class="set-row ${s.completed ? 'completed' : ''}">
          <div class="set-grid ${gridClass}">
            <button type="button" class="set-type-btn type-${escapeHtml(s.type || 'normal')}" data-ex-idx="${exIdx}" data-set-type="${sIdx}" data-focus-key="type-${exIdx}-${sIdx}" aria-label="Set ${escapeHtml(badgeLabel)}, ${escapeHtml(typeLabel)}. Tap to change set type or delete.">
              ${escapeHtml(badgeLabel)}
            </button>
            ${prevCellHtml}
            ${inputsHtml}
            <button type="button" class="set-check-btn ${s.completed ? 'checked' : ''}" data-ex-idx="${exIdx}" data-set-check="${sIdx}" data-focus-key="check-${exIdx}-${sIdx}" aria-pressed="${s.completed}" aria-label="${s.completed ? `Mark set ${sIdx + 1} incomplete` : `Complete set ${sIdx + 1}`}">
              ${icon('check', { size: 18 })}
            </button>
          </div>
          ${rpeRowHtml}
          <div class="set-pr-row" data-pr-slot="${escapeHtml(s.id || '')}" style="display:${prs.length > 0 ? 'flex' : 'none'};">
            ${prs.map((p) => `<span class="badge badge-gold">${icon('trophy', { size: 11 })} ${escapeHtml(p.label)}</span>`).join('')}
          </div>
        </div>
      `;
    })
    .join('');

  const beginnerCue =
    beginner && meta?.beginnerTip
      ? `
      <div class="beginner-cue-box">
        <span><strong>Tip:</strong> ${escapeHtml(meta.beginnerTip)}</span>
        <button type="button" class="btn btn-xs btn-secondary" style="flex-shrink:0;" data-ex-guide="${exIdx}">${t('formBtn')}</button>
      </div>
    `
      : '';

  const formattedTarget = formatTargetLabel(ex.targetReps, trackingType);
  const canWarmup = trackingType === 'weight_reps' || trackingType === 'bodyweight_reps';
  const overloadCue = !isEditingPast ? getProgressiveOverloadCue(prev, ex.targetReps, trackingType, unit) : null;
  const overloadHtml = overloadCue
    ? overloadCue.type === 'increase_weight'
      ? `<button type="button" class="small" data-apply-overload="${exIdx}" data-suggested-kg="${overloadCue.suggestedWeightKg}" style="width:100%;text-align:start;margin-top:6px;padding:7px 10px;border-radius:var(--radius-sm);background:var(--accent-soft);border:1px solid var(--accent-border);color:var(--accent);font-weight:700;display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span class="row" style="gap:6px;">${icon('sparkles', { size: 14 })}<span>${escapeHtml(
            t('overloadAddWeight', {
              w: formatWeight(overloadCue.suggestedWeightKg, unit),
              step: `${overloadCue.stepDisplay} ${weightLabel(unit)}`,
            })
          )}</span></span>
          <span class="badge badge-accent" style="flex-shrink:0;">${t('apply')}</span>
        </button>`
      : `<div class="small" style="margin-top:6px;padding:6px 10px;border-radius:var(--radius-sm);background:var(--accent-soft);color:var(--accent);font-weight:700;display:flex;align-items:center;gap:6px;">
          ${icon('sparkles', { size: 14 })}
          <span>${escapeHtml(
            t('overloadAddRep', {
              r: overloadCue.targetNextReps,
              w: formatWeight(overloadCue.lastWeightKg, unit),
            })
          )}</span>
        </div>`
    : '';

  return `
    <section class="workout-ex-card ${supersetClass}" aria-label="${escapeHtml(localizeExerciseName(ex))}">
      <div class="row-between">
        <div class="grow" style="min-width:0;">
          <div class="row-wrap" style="gap:6px;">
            <button type="button" class="ex-card-title-btn" data-ex-guide="${exIdx}">${escapeHtml(localizeExerciseName(ex))}</button>
            ${ex.supersetGroup ? `<span class="badge badge-secondary">Superset ${escapeHtml(ex.supersetGroup)}</span>` : ''}
          </div>
          ${formattedTarget ? `<div class="small muted">Target: ${escapeHtml(formattedTarget)}</div>` : ''}
        </div>
        <div class="row" style="gap:4px;">
          <button type="button" class="btn btn-xs btn-secondary mono" data-ex-rest="${exIdx}" aria-label="Rest timer for ${escapeHtml(localizeExerciseName(ex))}: ${formatDuration(ex.restSeconds || 90)}. Tap to change.">
            ${icon('clock', { size: 13 })} ${formatDuration(ex.restSeconds || 90)}
          </button>
          <button type="button" class="icon-btn" data-ex-menu="${exIdx}" aria-label="Options for ${escapeHtml(localizeExerciseName(ex))}">
            ${icon('more', { size: 18 })}
          </button>
        </div>
      </div>

      ${beginnerCue}
      ${overloadHtml}

      <input type="text" class="input" style="min-height:38px;padding:6px 10px;font-size:0.84rem;margin-top:8px;" placeholder="${t('exerciseNotePlaceholder')}" value="${escapeHtml(ex.note || '')}" data-ex-note="${exIdx}" aria-label="Note for ${escapeHtml(localizeExerciseName(ex))}" />

      <div class="set-table">
        <div class="set-grid ${gridClass} set-header">
          <span>${t('setCol')}</span>
          ${hasPrev ? `<span class="set-header-prev">${t('previousCol')}</span>` : ''}
          ${colLabels.map((l) => `<span>${escapeHtml(l)}</span>`).join('')}
          <span>${t('doneCol')}</span>
        </div>
        ${rowsHtml}
      </div>

      <div class="row" style="margin-top:10px;">
        <button type="button" class="btn btn-xs btn-secondary grow" data-add-set="${exIdx}" data-focus-key="add-set-${exIdx}">${icon('plus', { size: 14 })} ${t('addSet')}</button>
        ${
          fields.includes('duration')
            ? `<button type="button" class="btn btn-xs btn-soft" data-hold-timer="${exIdx}">${icon('play', { size: 13 })} ${t('timerBtn')}</button>`
            : ''
        }
        ${
          beginner && canWarmup
            ? `<button type="button" class="btn btn-xs btn-soft" data-add-warmup="${exIdx}">${icon('flame', { size: 14 })} ${t('warmupBtn')}</button>`
            : ''
        }
        ${
          ex.sets.length > 1
            ? `<button type="button" class="btn btn-xs btn-ghost muted" data-ex-idx="${exIdx}" data-del-set="${ex.sets.length - 1}" aria-label="Remove last set">${icon('trash', { size: 14 })}</button>`
            : ''
        }
      </div>
    </section>
  `;
}

function openSetTypePickerModal(set, { canDelete, onSelectType, onDelete }) {
  const current = set.type || 'normal';
  openModal({
    title: 'Set Type & Options',
    bodyHtml: `
      <div class="stack-sm">
        ${SET_TYPES.map(
          (t) => `
          <button type="button" class="card card-interactive" style="text-align:start;padding:12px;${current === t.id ? 'border-color:var(--accent);background:var(--accent-soft);' : ''}" data-pick-type="${t.id}">
            <div class="row">
              <span class="set-type-btn type-${t.id}" style="width:32px;height:32px;">${t.badge || '1'}</span>
              <div class="grow">
                <div style="font-weight:800;">${escapeHtml(t.label)}</div>
                <div class="small muted">${escapeHtml(t.description)}</div>
              </div>
              ${current === t.id ? `<span class="badge badge-accent">Active</span>` : ''}
            </div>
          </button>
        `
        ).join('')}
        ${
          canDelete
            ? `<button type="button" class="btn btn-danger btn-block" style="margin-top:6px;" data-del-this-set>${icon('trash', { size: 16 })} Delete This Set</button>`
            : ''
        }
      </div>
    `,
    onMount({ bodyEl, close }) {
      bodyEl.querySelectorAll('[data-pick-type]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = btn.dataset.pickType;
          close();
          onSelectType(picked);
        });
      });
      bodyEl.querySelector('[data-del-this-set]')?.addEventListener('click', () => {
        close();
        onDelete();
      });
    },
  });
}

function createWorkoutExerciseEntry(exerciseId, excludeWorkoutId = null) {
  const meta = store.getExercise(exerciseId);
  const prev = getPreviousExercisePerformance(store.workouts, exerciseId, excludeWorkoutId);
  const prevWorking = (prev?.sets || []).filter((s) => s.type !== 'warmup');
  const prevSource = prevWorking.length > 0 ? prevWorking : prev?.sets || [];
  const restSeconds = store.getExerciseRestSeconds(exerciseId);
  const defaultSetCount = prevSource.length ? Math.min(prevSource.length, 4) : 3;

  const sets = [];
  for (let i = 0; i < defaultSetCount; i++) {
    const p = prevSource[i];
    sets.push({
      id: generateId('set'),
      type: 'normal',
      weight: p?.weight ?? '',
      reps: p?.reps ?? '',
      duration: p?.duration ?? '',
      distance: p?.distance ?? '',
      completed: false,
      touched: false,
    });
  }

  return {
    uid: generateId('wex'),
    exerciseId,
    name: meta?.name || exerciseId,
    trackingType: meta?.trackingType || 'weight_reps',
    note: store.getExercisePinnedNote(exerciseId) || '',
    targetReps: '',
    restSeconds,
    supersetGroup: null,
    sets,
  };
}

function swapExerciseInWorkout(workout, exIdx, newExId, excludeWorkoutId = null) {
  const old = workout.exercises[exIdx];
  const fresh = createWorkoutExerciseEntry(newExId, excludeWorkoutId);
  fresh.supersetGroup = old.supersetGroup;
  workout.exercises[exIdx] = fresh;
}

function openExerciseOptionsModal(workout, exIdx, { isEditingPast, onChanged }) {
  const ex = workout.exercises[exIdx];
  if (!ex) return;
  const meta = store.getExercise(ex.exerciseId);
  const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
  const tracking = TRACKING_TYPE_MAP[trackingType];
  const usesWeight = tracking?.fields?.includes('weight');
  const canWarmup = trackingType === 'weight_reps' || trackingType === 'bodyweight_reps';
  const isBarbell = /barbell|smith|ez-bar|trap/i.test(meta?.equipment || '');
  const unit = store.settings.unit || 'kg';
  const firstWorkingWeighted =
    (ex.sets || []).find((s) => s.type !== 'warmup' && Number(s.weight) > 0) ||
    (ex.sets || []).find((s) => Number(s.weight) > 0);
  const initialWeightDisplay = firstWorkingWeighted ? kgToDisplay(firstWorkingWeighted.weight, unit) : null;
  const initialReps = Number(firstWorkingWeighted?.reps) || 8;

  openModal({
    title: localizeExerciseName(ex),
    bodyHtml: `
      <div class="stack-sm">
        <button type="button" class="btn btn-secondary btn-block" data-opt="guide">${icon('info', { size: 16 })} View Form Guide &amp; Alternatives</button>
        ${
          usesWeight
            ? `<div class="row">
                ${canWarmup ? `<button type="button" class="btn btn-soft grow" data-opt="warmup">${icon('flame', { size: 16 })} Warm-up Sets</button>` : ''}
                <button type="button" class="btn btn-secondary grow" data-opt="plates">${icon('dumbbell', { size: 16 })} Plates</button>
              </div>`
            : ''
        }
        <button type="button" class="btn btn-secondary btn-block" data-opt="replace">${icon('swap', { size: 16 })} Replace Exercise</button>
        <button type="button" class="btn btn-secondary btn-block" data-opt="copy-prev">${icon('copy', { size: 16 })} Copy All Previous Sets</button>
        <button type="button" class="btn btn-secondary btn-block" data-opt="superset">${icon('link', { size: 16 })} Superset Group: ${ex.supersetGroup ? `Group ${ex.supersetGroup}` : 'None'} (Tap to Cycle)</button>
        <div class="row">
          <button type="button" class="btn btn-secondary grow" data-opt="up" ${exIdx === 0 ? 'disabled' : ''}>${icon('chevronUp', { size: 16 })} Move Up</button>
          <button type="button" class="btn btn-secondary grow" data-opt="down" ${exIdx === workout.exercises.length - 1 ? 'disabled' : ''}>${icon('chevronDown', { size: 16 })} Move Down</button>
        </div>
        <button type="button" class="btn btn-danger btn-block" data-opt="remove">${icon('trash', { size: 16 })} Remove Exercise</button>
      </div>
    `,
    onMount({ bodyEl, close }) {
      bodyEl.querySelector('[data-opt="guide"]')?.addEventListener('click', () => {
        close();
        openExerciseDetail(ex.exerciseId, {
          onSwap(newId) {
            swapExerciseInWorkout(workout, exIdx, newId, isEditingPast ? workout.id : null);
            onChanged();
          },
        });
      });

      bodyEl.querySelector('[data-opt="warmup"]')?.addEventListener('click', () => {
        close();
        openWarmupCalculatorModal({
          exerciseName: localizeExerciseName(ex),
          initialWeightDisplay,
          initialReps,
          isBarbell,
          onInsertSets(warmupSets) {
            const newSets = warmupSets.map((ws) => ({
              id: generateId('set'),
              type: 'warmup',
              weight: ws.weightKg,
              reps: ws.reps,
              duration: '',
              distance: '',
              completed: false,
              touched: true,
            }));
            ex.sets = [...newSets, ...ex.sets];
            onChanged();
            showToast(`Added ${newSets.length} warm-up sets to ${localizeExerciseName(ex)}`, { type: 'success' });
          },
        });
      });

      bodyEl.querySelector('[data-opt="plates"]')?.addEventListener('click', () => {
        close();
        openPlateCalculatorModal({ initialWeightDisplay });
      });

      bodyEl.querySelector('[data-opt="replace"]')?.addEventListener('click', () => {
        close();
        openExercisePicker({
          title: `Replace ${localizeExerciseName(ex)}`,
          multi: false,
          onSelect([newId]) {
            if (!newId) return;
            swapExerciseInWorkout(workout, exIdx, newId, isEditingPast ? workout.id : null);
            onChanged();
            showToast('Exercise replaced', { type: 'success' });
          },
        });
      });

      bodyEl.querySelector('[data-opt="copy-prev"]')?.addEventListener('click', () => {
        const prev = getPreviousExercisePerformance(store.workouts, ex.exerciseId, isEditingPast ? workout.id : null);
        const prevWorking = (prev?.sets || []).filter((s) => s.type !== 'warmup');
        const src = prevWorking.length > 0 ? prevWorking : prev?.sets || [];
        if (src.length === 0) {
          showToast('No previous session found for this exercise.');
          close();
          return;
        }
        let ord = 0;
        for (const s of ex.sets || []) {
          if (s.type === 'warmup') continue;
          const p = src[ord] || src[src.length - 1];
          if (p && !s.completed) {
            if (p.weight !== undefined) s.weight = p.weight;
            if (p.reps !== undefined) s.reps = p.reps;
            if (p.duration !== undefined) s.duration = p.duration;
            if (p.distance !== undefined) s.distance = p.distance;
            s.touched = true;
          }
          ord++;
        }
        close();
        onChanged();
        showToast('Copied previous session numbers', { type: 'success' });
      });

      bodyEl.querySelector('[data-opt="superset"]')?.addEventListener('click', () => {
        const order = [null, 'A', 'B', 'C'];
        ex.supersetGroup = order[(order.indexOf(ex.supersetGroup || null) + 1) % order.length];
        close();
        onChanged();
      });

      bodyEl.querySelector('[data-opt="up"]')?.addEventListener('click', () => {
        if (exIdx > 0) {
          [workout.exercises[exIdx - 1], workout.exercises[exIdx]] = [workout.exercises[exIdx], workout.exercises[exIdx - 1]];
        }
        close();
        onChanged();
      });

      bodyEl.querySelector('[data-opt="down"]')?.addEventListener('click', () => {
        if (exIdx < workout.exercises.length - 1) {
          [workout.exercises[exIdx + 1], workout.exercises[exIdx]] = [workout.exercises[exIdx], workout.exercises[exIdx + 1]];
        }
        close();
        onChanged();
      });

      bodyEl.querySelector('[data-opt="remove"]')?.addEventListener('click', () => {
        workout.exercises.splice(exIdx, 1);
        close();
        onChanged();
        showToast(`Removed ${localizeExerciseName(ex)}`);
      });
    },
  });
}

function openWorkoutSummaryModal(savedWorkout, { onDone }) {
  const unit = store.settings.unit || 'kg';
  const stats = savedWorkout.stats || getWorkoutStats(savedWorkout);
  const prs = countWorkoutPRs(savedWorkout, store.workouts, store.exerciseLookup);
  const linkedRoutine = savedWorkout.routineId ? store.routines.find((r) => r.id === savedWorkout.routineId) : null;

  let doneCalled = false;
  let summaryDest = 'history';
  const finishSummary = () => {
    if (doneCalled) return;
    doneCalled = true;
    onDone(summaryDest);
  };

  openModal({
    title: t('workoutComplete'),
    bodyHtml: `
      <div class="stack-md">
        <div class="card card-accent" style="text-align:center;">
          <div style="font-size:1.25rem;font-weight:900;">${escapeHtml(savedWorkout.name)}</div>
          <div class="small muted" style="margin-top:4px;">Great job showing up and putting in the work!</div>
        </div>

        <div class="stats-strip">
          <div class="stat-tile">
            <div class="stat-value">${formatDurationHuman(stats.durationSeconds)}</div>
            <div class="stat-label">${t('duration')}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-value">${formatVolume(stats.totalVolume, unit)}</div>
            <div class="stat-label">${t('volume')}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-value">${stats.completedSets}</div>
            <div class="stat-label">${t('setsDone')}</div>
          </div>
        </div>

        ${
          prs.length > 0
            ? `<div class="card stack-sm" style="border-color:var(--pr-gold);">
                <div style="font-weight:800;color:var(--pr-gold);">${icon('trophy', { size: 16 })} ${prs.length} Personal Record${prs.length > 1 ? 's' : ''} Broken!</div>
                <div class="row-wrap">
                  ${prs.map((p) => `<span class="badge badge-gold">${escapeHtml(p.exerciseName)} · ${escapeHtml(p.label)}</span>`).join('')}
                </div>
              </div>`
            : ''
        }

        <button type="button" class="btn btn-secondary btn-block" id="sum-copy-summary">${icon('copy', { size: 16 })} ${t('copySummary')}</button>

        ${
          linkedRoutine
            ? `<button type="button" class="btn btn-secondary btn-block" id="sum-update-routine">${icon('edit', { size: 16 })} Update "${escapeHtml(linkedRoutine.name)}" Template</button>`
            : ''
        }
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary grow" id="sum-home-btn">${t('done')}</button>
      <button type="button" class="btn btn-primary grow" id="sum-done-btn">${t('viewHistory')}</button>
    `,
    onMount({ bodyEl, footerEl, close }) {
      bodyEl.querySelector('#sum-copy-summary')?.addEventListener('click', async () => {
        const text = buildWorkoutSummaryText(savedWorkout, store.exerciseLookup, prs, unit);
        try {
          await navigator.clipboard.writeText(text);
          showToast(t('summaryCopied'), { type: 'success' });
        } catch {
          showToast('Could not access clipboard.', { type: 'error' });
        }
      });
      bodyEl.querySelector('#sum-update-routine')?.addEventListener('click', async (e) => {
        await store.updateRoutineFromWorkout(linkedRoutine.id, savedWorkout);
        e.currentTarget.disabled = true;
        e.currentTarget.textContent = 'Routine Template Updated';
        showToast('Routine updated with today’s exercises & sets', { type: 'success' });
      });
      footerEl.querySelector('#sum-done-btn')?.addEventListener('click', () => {
        summaryDest = 'history';
        close();
      });
      footerEl.querySelector('#sum-home-btn')?.addEventListener('click', () => {
        summaryDest = 'home';
        close();
      });
    },
    onClose: finishSummary,
  });
}

function countUncheckedTouchedSets(workout) {
  let count = 0;
  for (const ex of workout.exercises || []) {
    for (const s of ex.sets || []) {
      if (!s.completed && s.touched && (Number(s.weight) > 0 || Number(s.reps) > 0 || Number(s.duration) > 0 || Number(s.distance) > 0)) {
        count++;
      }
    }
  }
  return count;
}

function markTouchedSetsCompleted(workout) {
  for (const ex of workout.exercises || []) {
    for (const s of ex.sets || []) {
      if (!s.completed && s.touched && (Number(s.weight) > 0 || Number(s.reps) > 0 || Number(s.duration) > 0 || Number(s.distance) > 0)) {
        s.completed = true;
      }
    }
  }
}
