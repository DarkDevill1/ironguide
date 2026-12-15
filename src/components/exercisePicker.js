/**
 * Fast, searchable, multi-filter Exercise Picker modal.
 * Keeps Beginner chip visible upfront and automatically prompts to expand when a search has 0 beginner matches.
 */

import { store } from '../state/store.js';
import { CATEGORIES, MUSCLE_FILTER_GROUPS, MUSCLE_MAP, DIFFICULTY_MAP } from '../data/taxonomy.js';
import { filterExercises } from '../data/exercises/index.js';
import { openModal } from './modal.js';
import { openExerciseDetail } from './exerciseDetail.js';
import { openCustomExerciseModal } from './customExerciseModal.js';
import { icon } from './icons.js';
import { escapeHtml } from './toast.js';
import { t, localizeMuscle, localizeExerciseName, localizeEquipment } from '../services/i18n.js';

export function openExercisePicker({
  title = null,
  multi = true,
  defaultBeginnerFilter = null,
  onSelect = () => {},
} = {}) {
  const selected = new Set();
  const state = {
    query: '',
    category: 'all',
    muscleGroup: 'all',
    difficulty: defaultBeginnerFilter ?? (store.settings.beginnerMode ? 'beginner' : 'all'),
    favoritesOnly: false,
    limit: 60,
  };

  const modal = openModal({
    title: title || t('addExercises'),
    bodyHtml: `
      <div class="stack-sm">
        <div class="row">
          <div class="search-box grow">
            ${icon('search', { size: 17 })}
            <input type="search" class="input" id="picker-search" aria-label="${t('searchExercisesPlaceholder')}" placeholder="${t('searchExercisesPlaceholder')}" autocomplete="off" />
            <button type="button" class="search-clear" id="picker-clear" aria-label="${t('clearSearch')}" style="display:none;">${icon('x', { size: 15 })}</button>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="picker-new-custom" title="${t('createCustomExercise')}">${icon('plus', { size: 16 })} ${t('customBtn')}</button>
        </div>

        <div class="chip-bar" id="picker-muscle-chips" role="group" aria-label="Filter by level and muscle">
          <button type="button" class="chip ${state.difficulty === 'beginner' ? 'active' : ''}" aria-pressed="${state.difficulty === 'beginner'}" data-diff-beginner>${t('beginnerOnly')}</button>
          <button type="button" class="chip active" aria-pressed="true" data-muscle="all">${t('allMuscles')}</button>
          <button type="button" class="chip" aria-pressed="false" data-fav-toggle>${icon('star', { size: 13 })} ${t('savedChip')}</button>
          ${MUSCLE_FILTER_GROUPS.map((g) => `<button type="button" class="chip" aria-pressed="false" data-muscle="${g.id}">${escapeHtml(t(`mg_${g.id}`))}</button>`).join('')}
        </div>

        <div class="chip-bar" id="picker-cat-chips" role="group" aria-label="Filter by equipment">
          <button type="button" class="chip active" aria-pressed="true" data-cat="all">${t('allTypes')}</button>
          ${CATEGORIES.map((c) => `<button type="button" class="chip" aria-pressed="false" data-cat="${c.id}">${escapeHtml(t(`cat_${c.id}`))}</button>`).join('')}
        </div>

        <div class="row-between small muted" id="picker-count-row"></div>
        <div class="stack-sm" id="picker-list"></div>
      </div>
    `,
    footerHtml: multi
      ? `<button type="button" class="btn btn-secondary" data-picker-cancel>${t('cancel')}</button>
         <button type="button" class="btn btn-primary grow" id="picker-confirm" disabled>${t('addSelected', { n: 0 })}</button>`
      : `<button type="button" class="btn btn-secondary btn-block" data-picker-cancel>${t('cancel')}</button>`,
    onMount({ bodyEl, footerEl, close }) {
      const searchEl = bodyEl.querySelector('#picker-search');
      const clearEl = bodyEl.querySelector('#picker-clear');
      const listEl = bodyEl.querySelector('#picker-list');
      const countEl = bodyEl.querySelector('#picker-count-row');
      const confirmBtn = footerEl.querySelector('#picker-confirm');

      const updateConfirm = () => {
        if (!confirmBtn) return;
        confirmBtn.disabled = selected.size === 0;
        confirmBtn.textContent = t('addSelected', { n: selected.size });
      };

      const clearBeginnerFilter = () => {
        state.difficulty = 'all';
        const btn = bodyEl.querySelector('[data-diff-beginner]');
        if (btn) {
          btn.classList.remove('active');
          btn.setAttribute('aria-pressed', 'false');
        }
        renderList();
      };

      const renderList = () => {
        const all = store.getAllExercises();
        const favIds = store.getFavoriteIds();
        const filtered = filterExercises(all, {
          ...state,
          favoriteIds: favIds,
        });

        // If user searched something like "Bench Press" or "Deadlift" while Beginner Only is active, check all levels!
        const allLevelCount =
          state.difficulty === 'beginner' && state.query.trim().length >= 2
            ? filterExercises(all, { ...state, difficulty: 'all', favoriteIds: favIds }).length
            : filtered.length;

        countEl.innerHTML = `<span>${t('showingOf', { a: Math.min(filtered.length, state.limit), b: filtered.length })}</span>${
          state.difficulty === 'beginner'
            ? `<button type="button" class="btn btn-xs btn-soft" id="picker-show-all-diff">${allLevelCount > filtered.length ? t('showAllLevelsCount', { n: allLevelCount }) : t('showAllLevels')}</button>`
            : ''
        }`;

        countEl.querySelector('#picker-show-all-diff')?.addEventListener('click', clearBeginnerFilter);

        if (filtered.length === 0) {
          listEl.innerHTML = `
            <div class="empty-state" style="padding:28px 12px;">
              <h3>${t('noMatchingExercises')}</h3>
              <p>${
                state.difficulty === 'beginner' && allLevelCount > 0
                  ? escapeHtml(t('foundOtherLevels', { n: allLevelCount, q: state.query }))
                  : t('noMatchingHint')
              }</p>
              <div class="row" style="justify-content:center;flex-wrap:wrap;">
                ${
                  state.difficulty === 'beginner' && allLevelCount > 0
                    ? `<button type="button" class="btn btn-primary btn-sm" id="empty-show-all">${t('showAllMatches', { n: allLevelCount })}</button>`
                    : ''
                }
                <button type="button" class="btn btn-soft btn-sm" id="empty-create-custom">${icon('plus', { size: 15 })} ${t('createCustomExercise')}</button>
              </div>
            </div>
          `;
          listEl.querySelector('#empty-show-all')?.addEventListener('click', clearBeginnerFilter);
          listEl.querySelector('#empty-create-custom')?.addEventListener('click', openNewCustom);
          return;
        }

        const slice = filtered.slice(0, state.limit);
        listEl.innerHTML =
          slice
            .map((ex) => {
              const isSel = selected.has(ex.id);
              const primaryNames = (ex.primaryMuscles || [])
                .map((m) => localizeMuscle(m, MUSCLE_MAP[m]?.label || m))
                .join(', ');
              return `
                <div class="ex-list-item" style="${isSel ? 'border-color:var(--accent);background:var(--accent-soft);' : ''}">
                  <button type="button" class="grow" style="text-align:start;" data-pick-id="${escapeHtml(ex.id)}">
                    <div class="ex-list-name">${escapeHtml(localizeExerciseName(ex))} ${ex.isCustom ? `<span class="badge badge-gold">${t('customBtn')}</span>` : ''}</div>
                    <div class="ex-list-meta">${escapeHtml(primaryNames)} · ${escapeHtml(localizeEquipment(ex.equipment))} · ${escapeHtml(t(`diff_${ex.difficulty}`))}</div>
                  </button>
                  <button type="button" class="icon-btn" data-info-id="${escapeHtml(ex.id)}" aria-label="View guide for ${escapeHtml(localizeExerciseName(ex))}">
                    ${icon('info', { size: 18 })}
                  </button>
                  ${
                    multi
                      ? `<button type="button" class="set-check-btn ${isSel ? 'checked' : ''}" data-pick-id="${escapeHtml(ex.id)}" aria-pressed="${isSel}" aria-label="${isSel ? `Deselect ${escapeHtml(localizeExerciseName(ex))}` : `Select ${escapeHtml(localizeExerciseName(ex))}`}">${icon(isSel ? 'check' : 'plus', { size: 17 })}</button>`
                      : ''
                  }
                </div>
              `;
            })
            .join('') +
          (filtered.length > state.limit
            ? `<button type="button" class="btn btn-secondary btn-sm btn-block" id="picker-load-more">${t('showMoreRemaining', { n: filtered.length - state.limit })}</button>`
            : '');

        listEl.querySelectorAll('[data-pick-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.pickId;
            if (!multi) {
              onSelect([id]);
              close();
              return;
            }
            if (selected.has(id)) selected.delete(id);
            else selected.add(id);
            updateConfirm();
            renderList();
          });
        });

        listEl.querySelectorAll('[data-info-id]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openExerciseDetail(btn.dataset.infoId);
          });
        });

        listEl.querySelector('#picker-load-more')?.addEventListener('click', () => {
          state.limit += 80;
          renderList();
        });
      };

      const openNewCustom = () => {
        openCustomExerciseModal(null, {
          onSaved(created) {
            if (!multi) {
              onSelect([created.id]);
              close();
            } else {
              selected.add(created.id);
              updateConfirm();
              renderList();
            }
          },
        });
      };

      bodyEl.querySelector('#picker-new-custom')?.addEventListener('click', openNewCustom);

      searchEl.addEventListener('input', () => {
        state.query = searchEl.value;
        state.limit = 60;
        clearEl.style.display = state.query ? 'inline-flex' : 'none';
        renderList();
      });

      clearEl.addEventListener('click', () => {
        searchEl.value = '';
        state.query = '';
        clearEl.style.display = 'none';
        searchEl.focus();
        renderList();
      });

      bodyEl.querySelectorAll('[data-muscle]').forEach((chip) => {
        chip.addEventListener('click', () => {
          state.muscleGroup = chip.dataset.muscle;
          state.limit = 60;
          bodyEl.querySelectorAll('[data-muscle]').forEach((c) => {
            const act = c === chip;
            c.classList.toggle('active', act);
            c.setAttribute('aria-pressed', String(act));
          });
          renderList();
        });
      });

      bodyEl.querySelector('[data-fav-toggle]')?.addEventListener('click', (e) => {
        state.favoritesOnly = !state.favoritesOnly;
        state.limit = 60;
        e.currentTarget.classList.toggle('active', state.favoritesOnly);
        e.currentTarget.setAttribute('aria-pressed', String(state.favoritesOnly));
        renderList();
      });

      bodyEl.querySelectorAll('[data-cat]').forEach((chip) => {
        chip.addEventListener('click', () => {
          state.category = chip.dataset.cat;
          state.limit = 60;
          bodyEl.querySelectorAll('[data-cat]').forEach((c) => {
            const act = c === chip;
            c.classList.toggle('active', act);
            c.setAttribute('aria-pressed', String(act));
          });
          renderList();
        });
      });

      bodyEl.querySelector('[data-diff-beginner]')?.addEventListener('click', (e) => {
        state.difficulty = state.difficulty === 'beginner' ? 'all' : 'beginner';
        state.limit = 60;
        const isBeg = state.difficulty === 'beginner';
        e.currentTarget.classList.toggle('active', isBeg);
        e.currentTarget.setAttribute('aria-pressed', String(isBeg));
        renderList();
      });

      footerEl.querySelector('[data-picker-cancel]')?.addEventListener('click', close);
      confirmBtn?.addEventListener('click', () => {
        onSelect([...selected]);
        close();
      });

      renderList();
    },
  });

  return modal;
}
