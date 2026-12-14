/**
 * Routine Builder & Editor view.
 */

import { store, deepClone } from '../state/store.js';
import { formatDuration } from '../services/units.js';
import { icon } from '../components/icons.js';
import { openExercisePicker } from '../components/exercisePicker.js';
import { openRestPresetModal } from '../components/restTimerBar.js';
import { escapeHtml, showToast } from '../components/toast.js';
import { t } from '../services/i18n.js';

export function renderRoutineEditorView(container, { navigate, routineId = null }) {
  const existing = routineId ? store.routines.find((r) => r.id === routineId) : null;
  const draft = existing
    ? deepClone(existing)
    : {
        id: null,
        name: '',
        notes: '',
        exercises: [],
      };

  const render = () => {
    const itemsHtml = draft.exercises.length
      ? draft.exercises
          .map((item, idx) => {
            const meta = store.getExercise(item.exerciseId);
            const displayName = meta?.name || item.name || item.exerciseId;
            return `
              <div class="card stack-sm" style="padding:12px;">
                <div class="row-between">
                  <div class="grow" style="min-width:0;">
                    <div style="font-weight:800;">${escapeHtml(displayName)}</div>
                    <div class="small muted">${escapeHtml(meta?.equipment || '')}${item.supersetGroup ? ` · Superset ${escapeHtml(item.supersetGroup)}` : ''}</div>
                  </div>
                  <div class="row" style="gap:2px;">
                    <button type="button" class="icon-btn" data-rt-up="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Move ${escapeHtml(displayName)} up">${icon('chevronUp', { size: 17 })}</button>
                    <button type="button" class="icon-btn" data-rt-down="${idx}" ${idx === draft.exercises.length - 1 ? 'disabled' : ''} aria-label="Move ${escapeHtml(displayName)} down">${icon('chevronDown', { size: 17 })}</button>
                    <button type="button" class="icon-btn" style="color:var(--danger);" data-rt-del="${idx}" aria-label="Remove ${escapeHtml(displayName)}">${icon('trash', { size: 17 })}</button>
                  </div>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
                  <div class="field">
                    <label class="field-label" style="font-size:0.74rem;" for="rt-sets-${idx}">${t('setsLabel')}</label>
                    <input id="rt-sets-${idx}" type="number" inputmode="numeric" min="1" max="12" class="input" style="min-height:40px;text-align:center;" value="${item.sets || 3}" data-rt-sets="${idx}" />
                  </div>
                  <div class="field">
                    <label class="field-label" style="font-size:0.74rem;" for="rt-reps-${idx}">${t('targetLabel')}</label>
                    <input id="rt-reps-${idx}" type="text" class="input" style="min-height:40px;text-align:center;" placeholder="8–12" value="${escapeHtml(item.targetReps || '')}" data-rt-reps="${idx}" />
                  </div>
                  <div class="field">
                    <span class="field-label" style="font-size:0.74rem;">${t('restBtn')}</span>
                    <button type="button" class="btn btn-secondary btn-sm mono" style="width:100%;" data-rt-rest="${idx}" aria-label="Rest timer for ${escapeHtml(displayName)}: ${formatDuration(item.restSeconds || 90)}">${formatDuration(item.restSeconds || 90)}</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')
      : `<div class="card empty-state" style="padding:24px 12px;">
          <h3>${t('noRoutineExercises')}</h3>
          <p>${t('noRoutineExercisesDesc')}</p>
        </div>`;

    container.innerHTML = `
      <div class="stack-md">
        <div class="card stack-sm">
          <div class="field">
            <label class="field-label" for="rt-name">${t('routineName')}</label>
            <input id="rt-name" type="text" class="input" placeholder="${t('routineNamePlaceholder')}" value="${escapeHtml(draft.name)}" />
          </div>
          <div class="field">
            <label class="field-label" for="rt-notes">${t('routineNotes')}</label>
            <input id="rt-notes" type="text" class="input" placeholder="${t('routineNotesPlaceholder')}" value="${escapeHtml(draft.notes || '')}" />
          </div>
        </div>

        <div class="section-head">
          <h2 class="section-title">${t('navExercises')} (${draft.exercises.length})</h2>
          <button type="button" class="btn btn-xs btn-soft" id="rt-add-ex-top">${icon('plus', { size: 14 })} ${t('addBtn')}</button>
        </div>

        <div class="stack-sm">${itemsHtml}</div>

        <button type="button" class="btn btn-soft btn-block" id="rt-add-ex">${icon('plus', { size: 18 })} ${t('addExercises')}</button>

        <div class="row" style="margin-top:6px;">
          <button type="button" class="btn btn-secondary grow" id="rt-cancel">${t('cancel')}</button>
          <button type="button" class="btn btn-primary grow" id="rt-save">${icon('check', { size: 17 })} ${t('saveRoutine')}</button>
        </div>
      </div>
    `;

    container.querySelector('#rt-name')?.addEventListener('input', (e) => {
      draft.name = e.target.value;
    });
    container.querySelector('#rt-notes')?.addEventListener('input', (e) => {
      draft.notes = e.target.value;
    });

    const addExercises = () => {
      openExercisePicker({
        title: t('addToRoutine'),
        multi: true,
        onSelect(ids) {
          for (const exId of ids) {
            const meta = store.getExercise(exId);
            draft.exercises.push({
              exerciseId: exId,
              name: meta?.name || exId,
              trackingType: meta?.trackingType || 'weight_reps',
              sets: 3,
              targetReps: meta?.trackingType === 'time' ? '30–45s' : '8–12',
              restSeconds: store.getExerciseRestSeconds(exId),
              supersetGroup: null,
              note: '',
            });
          }
          render();
        },
      });
    };

    container.querySelector('#rt-add-ex')?.addEventListener('click', addExercises);
    container.querySelector('#rt-add-ex-top')?.addEventListener('click', addExercises);

    container.querySelectorAll('[data-rt-sets]').forEach((inp) => {
      const updateSets = (clampDom) => {
        const idx = Number(inp.dataset.rtSets);
        const val = Math.max(1, Math.min(12, parseInt(inp.value, 10) || 3));
        draft.exercises[idx].sets = val;
        if (clampDom) inp.value = String(val);
      };
      inp.addEventListener('input', () => updateSets(false));
      inp.addEventListener('change', () => updateSets(true));
    });

    container.querySelectorAll('[data-rt-reps]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.rtReps);
        draft.exercises[idx].targetReps = inp.value;
      });
    });

    container.querySelectorAll('[data-rt-rest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.rtRest);
        openRestPresetModal({
          currentSeconds: draft.exercises[idx].restSeconds || 90,
          onSelect(sec) {
            draft.exercises[idx].restSeconds = sec;
            render();
          },
        });
      });
    });

    container.querySelectorAll('[data-rt-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.rtUp);
        if (idx > 0) {
          [draft.exercises[idx - 1], draft.exercises[idx]] = [draft.exercises[idx], draft.exercises[idx - 1]];
          render();
        }
      });
    });

    container.querySelectorAll('[data-rt-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.rtDown);
        if (idx < draft.exercises.length - 1) {
          [draft.exercises[idx + 1], draft.exercises[idx]] = [draft.exercises[idx], draft.exercises[idx + 1]];
          render();
        }
      });
    });

    container.querySelectorAll('[data-rt-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draft.exercises.splice(Number(btn.dataset.rtDel), 1);
        render();
      });
    });

    container.querySelector('#rt-cancel')?.addEventListener('click', () => navigate('home'));
    container.querySelector('#rt-save')?.addEventListener('click', async () => {
      if (!draft.name.trim()) {
        showToast(t('enterRoutineName'), { type: 'error' });
        container.querySelector('#rt-name')?.focus();
        return;
      }
      if (draft.exercises.length === 0) {
        showToast(t('addOneExercise'), { type: 'error' });
        return;
      }
      try {
        await store.saveRoutine({ ...draft, name: draft.name.trim() });
        showToast(t('savedRoutine', { name: draft.name.trim() }), { type: 'success' });
        navigate('home');
      } catch {
        showToast(t('couldNotSaveRoutine'), { type: 'error' });
      }
    });
  };

  render();
}
