/**
 * Create / Edit Custom Exercise modal form.
 */

import { store } from '../state/store.js';
import { CATEGORIES, DIFFICULTIES, MUSCLES, TRACKING_TYPES } from '../data/taxonomy.js';
import { openModal } from './modal.js';
import { escapeHtml, showToast } from './toast.js';

export function openCustomExerciseModal(existing = null, { onSaved = null } = {}) {
  const isEdit = Boolean(existing);
  const selectedPrimary = new Set(existing?.primaryMuscles || ['chest']);
  const selectedSecondary = new Set(existing?.secondaryMuscles || []);

  const bodyHtml = `
    <form id="custom-ex-form" class="stack-md">
      <div class="field">
        <label class="field-label" for="cex-name">Exercise Name *</label>
        <input id="cex-name" class="input" type="text" required maxlength="80" placeholder="e.g. Cable Bayesian Curl" value="${escapeHtml(existing?.name || '')}" />
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div class="field">
          <label class="field-label" for="cex-cat">Category</label>
          <select id="cex-cat" class="select">
            ${CATEGORIES.map((c) => `<option value="${c.id}" ${existing?.category === c.id ? 'selected' : ''}>${escapeHtml(c.label)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="cex-diff">Difficulty</label>
          <select id="cex-diff" class="select">
            ${DIFFICULTIES.map((d) => `<option value="${d.id}" ${(existing?.difficulty || 'beginner') === d.id ? 'selected' : ''}>${escapeHtml(d.label)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div class="field">
          <label class="field-label" for="cex-equip">Equipment</label>
          <input id="cex-equip" class="input" type="text" placeholder="e.g. Dumbbell, Cable" value="${escapeHtml(existing?.equipment || 'Dumbbell')}" />
        </div>
        <div class="field">
          <label class="field-label" for="cex-rest">Default Rest (sec)</label>
          <input id="cex-rest" class="input" type="number" min="15" max="300" step="5" value="${existing?.defaultRestSeconds || 90}" />
        </div>
      </div>

      <div class="field">
        <label class="field-label" for="cex-track">What to Track</label>
        <select id="cex-track" class="select">
          ${TRACKING_TYPES.map((t) => `<option value="${t.id}" ${(existing?.trackingType || 'weight_reps') === t.id ? 'selected' : ''}>${escapeHtml(t.label)}</option>`).join('')}
        </select>
      </div>

      <div class="field">
        <label class="field-label">Primary Muscles * (tap to toggle)</label>
        <div class="row-wrap" id="cex-primary-muscles">
          ${MUSCLES.map(
            (m) =>
              `<button type="button" class="chip ${selectedPrimary.has(m.id) ? 'active' : ''}" data-pm="${m.id}">${escapeHtml(m.label)}</button>`
          ).join('')}
        </div>
      </div>

      <div class="field">
        <label class="field-label">Secondary Muscles (optional)</label>
        <div class="row-wrap" id="cex-secondary-muscles">
          ${MUSCLES.map(
            (m) =>
              `<button type="button" class="chip ${selectedSecondary.has(m.id) ? 'active' : ''}" data-sm="${m.id}">${escapeHtml(m.label)}</button>`
          ).join('')}
        </div>
      </div>

      <div class="field">
        <label class="field-label" for="cex-steps">Step-by-Step Instructions (one per line)</label>
        <textarea id="cex-steps" class="textarea" placeholder="Set bench to 30 degrees&#10;Brace core and lower with control&#10;Press back to lockout">${escapeHtml((existing?.steps || []).join('\n'))}</textarea>
      </div>

      <div class="field">
        <label class="field-label" for="cex-mistakes">Common Mistakes (one per line, optional)</label>
        <textarea id="cex-mistakes" class="textarea" style="min-height:60px;" placeholder="Flaring elbows too wide">${escapeHtml((existing?.commonMistakes || []).join('\n'))}</textarea>
      </div>

      <div class="field">
        <label class="field-label" for="cex-safety">Safety Tips (one per line, optional)</label>
        <textarea id="cex-safety" class="textarea" style="min-height:60px;" placeholder="Use a spotter or safety pins on heavy sets">${escapeHtml((existing?.safetyTips || []).join('\n'))}</textarea>
      </div>

      <div class="field">
        <label class="field-label" for="cex-tip">Beginner Tip / Personal Cue (optional)</label>
        <input id="cex-tip" class="input" type="text" placeholder="Short form cue to remember" value="${escapeHtml(existing?.beginnerTip || '')}" />
      </div>
    </form>
  `;

  openModal({
    title: isEdit ? 'Edit Custom Exercise' : 'Create Custom Exercise',
    bodyHtml,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-cancel>Cancel</button>
      <button type="button" class="btn btn-primary grow" data-save>${isEdit ? 'Save Changes' : 'Create Exercise'}</button>
    `,
    onMount({ bodyEl, footerEl, close }) {
      bodyEl.querySelectorAll('[data-pm]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const id = chip.dataset.pm;
          if (selectedPrimary.has(id)) {
            if (selectedPrimary.size > 1) {
              selectedPrimary.delete(id);
              chip.classList.remove('active');
            }
          } else {
            selectedPrimary.add(id);
            selectedSecondary.delete(id);
            chip.classList.add('active');
            bodyEl.querySelector(`[data-sm="${id}"]`)?.classList.remove('active');
          }
        });
      });

      bodyEl.querySelectorAll('[data-sm]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const id = chip.dataset.sm;
          if (selectedPrimary.has(id)) return;
          if (selectedSecondary.has(id)) {
            selectedSecondary.delete(id);
            chip.classList.remove('active');
          } else {
            selectedSecondary.add(id);
            chip.classList.add('active');
          }
        });
      });

      footerEl.querySelector('[data-cancel]')?.addEventListener('click', close);
      footerEl.querySelector('[data-save]')?.addEventListener('click', async () => {
        const name = bodyEl.querySelector('#cex-name').value.trim();
        if (!name) {
          showToast('Please enter an exercise name.', { type: 'error' });
          bodyEl.querySelector('#cex-name').focus();
          return;
        }
        const splitLines = (id) =>
          bodyEl
            .querySelector(id)
            .value.split('\n')
            .map((l) => l.trim())
            .filter(Boolean);

        const saved = await store.saveCustomExercise({
          id: existing?.id,
          name,
          category: bodyEl.querySelector('#cex-cat').value,
          equipment: bodyEl.querySelector('#cex-equip').value.trim() || 'Bodyweight',
          difficulty: bodyEl.querySelector('#cex-diff').value,
          trackingType: bodyEl.querySelector('#cex-track').value,
          defaultRestSeconds: Math.max(15, Math.min(300, Number(bodyEl.querySelector('#cex-rest').value) || 90)),
          primaryMuscles: [...selectedPrimary],
          secondaryMuscles: [...selectedSecondary].filter((m) => !selectedPrimary.has(m)),
          steps: splitLines('#cex-steps'),
          commonMistakes: splitLines('#cex-mistakes'),
          safetyTips: splitLines('#cex-safety'),
          alternatives: existing?.alternatives || [],
          beginnerTip: bodyEl.querySelector('#cex-tip').value.trim(),
        });

        showToast(isEdit ? 'Custom exercise updated' : `Created "${saved.name}"`, { type: 'success' });
        if (onSaved) onSaved(saved);
        close();
      });
    },
  });
}
