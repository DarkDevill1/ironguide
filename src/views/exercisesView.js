/**
 * Exercise Library view — search & filter 347+ built-in + custom exercises.
 */

import { store } from '../state/store.js';
import { CATEGORIES, DIFFICULTIES, MUSCLE_FILTER_GROUPS, MUSCLE_MAP } from '../data/taxonomy.js';
import { filterExercises } from '../data/exercises/index.js';
import { t, localizeMuscle, localizeExerciseName, localizeEquipment } from '../services/i18n.js';
import { icon } from '../components/icons.js';
import { openExerciseDetail } from '../components/exerciseDetail.js';
import { openCustomExerciseModal } from '../components/customExerciseModal.js';
import { escapeHtml } from '../components/toast.js';

const viewState = {
  query: '',
  category: 'all',
  muscleGroup: 'all',
  difficulty: 'all',
  favoritesOnly: false,
  customOnly: false,
  limit: 60,
};

let unsubCustom = null;

export function renderExercisesView(container) {
  if (unsubCustom) {
    unsubCustom();
    unsubCustom = null;
  }

  const renderShell = () => {
    if (!document.contains(container)) return;
    container.innerHTML = `
      <div class="stack-sm">
        <div class="row">
          <div class="search-box grow">
            ${icon('search', { size: 17 })}
            <input type="search" class="input" id="ex-search" aria-label="${t('searchExercisesPlaceholder')}" placeholder="${t('searchExercisesPlaceholder')}" value="${escapeHtml(viewState.query)}" autocomplete="off" />
            <button type="button" class="search-clear" id="ex-clear" aria-label="${t('clearSearch')}" style="display:${viewState.query ? 'inline-flex' : 'none'};">${icon('x', { size: 15 })}</button>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="ex-create-btn">${icon('plus', { size: 16 })} ${t('customBtn')}</button>
        </div>

        <div class="chip-bar" role="group" aria-label="${t('allMuscles')}">
          <button type="button" class="chip ${viewState.muscleGroup === 'all' ? 'active' : ''}" aria-pressed="${viewState.muscleGroup === 'all'}" data-ex-muscle="all">${t('allMuscles')}</button>
          <button type="button" class="chip ${viewState.favoritesOnly ? 'active' : ''}" aria-pressed="${viewState.favoritesOnly}" data-ex-fav>${icon('star', { size: 13 })} ${t('savedChip')}</button>
          <button type="button" class="chip ${viewState.customOnly ? 'active' : ''}" aria-pressed="${viewState.customOnly}" data-ex-custom>${t('customBtn')} (${store.customExercises.length})</button>
          ${MUSCLE_FILTER_GROUPS.map(
            (g) => `<button type="button" class="chip ${viewState.muscleGroup === g.id ? 'active' : ''}" aria-pressed="${viewState.muscleGroup === g.id}" data-ex-muscle="${g.id}">${escapeHtml(t(`mg_${g.id}`) || g.label)}</button>`
          ).join('')}
        </div>

        <div class="chip-bar" role="group" aria-label="${t('allEquipment')}">
          <button type="button" class="chip ${viewState.category === 'all' ? 'active' : ''}" aria-pressed="${viewState.category === 'all'}" data-ex-cat="all">${t('allEquipment')}</button>
          ${CATEGORIES.map(
            (c) => `<button type="button" class="chip ${viewState.category === c.id ? 'active' : ''}" aria-pressed="${viewState.category === c.id}" data-ex-cat="${c.id}">${escapeHtml(t(`cat_${c.id}`) || c.shortLabel)}</button>`
          ).join('')}
        </div>

        <div class="chip-bar" role="group" aria-label="${t('allLevels')}">
          <button type="button" class="chip ${viewState.difficulty === 'all' ? 'active' : ''}" aria-pressed="${viewState.difficulty === 'all'}" data-ex-diff="all">${t('allLevels')}</button>
          ${DIFFICULTIES.map(
            (d) => `<button type="button" class="chip ${viewState.difficulty === d.id ? 'active' : ''}" aria-pressed="${viewState.difficulty === d.id}" data-ex-diff="${d.id}">${escapeHtml(t(`diff_${d.id}`) || d.label)}</button>`
          ).join('')}
        </div>

        <div class="row-between small muted" id="ex-count-bar"></div>
        <div class="stack-sm" id="ex-results-list"></div>
      </div>
    `;

    const searchEl = container.querySelector('#ex-search');
    const clearEl = container.querySelector('#ex-clear');

    searchEl.addEventListener('input', () => {
      viewState.query = searchEl.value;
      viewState.limit = 60;
      clearEl.style.display = viewState.query ? 'inline-flex' : 'none';
      renderList();
    });

    clearEl.addEventListener('click', () => {
      searchEl.value = '';
      viewState.query = '';
      clearEl.style.display = 'none';
      searchEl.focus();
      renderList();
    });

    container.querySelector('#ex-create-btn')?.addEventListener('click', () => {
      openCustomExerciseModal(null, { onSaved: () => renderShell() });
    });

    container.querySelectorAll('[data-ex-muscle]').forEach((chip) => {
      chip.addEventListener('click', () => {
        viewState.muscleGroup = chip.dataset.exMuscle;
        viewState.limit = 60;
        container.querySelectorAll('[data-ex-muscle]').forEach((c) => {
          const act = c === chip;
          c.classList.toggle('active', act);
          c.setAttribute('aria-pressed', String(act));
        });
        renderList();
      });
    });

    container.querySelector('[data-ex-fav]')?.addEventListener('click', (e) => {
      viewState.favoritesOnly = !viewState.favoritesOnly;
      viewState.limit = 60;
      e.currentTarget.classList.toggle('active', viewState.favoritesOnly);
      e.currentTarget.setAttribute('aria-pressed', String(viewState.favoritesOnly));
      renderList();
    });

    container.querySelector('[data-ex-custom]')?.addEventListener('click', (e) => {
      viewState.customOnly = !viewState.customOnly;
      viewState.limit = 60;
      e.currentTarget.classList.toggle('active', viewState.customOnly);
      e.currentTarget.setAttribute('aria-pressed', String(viewState.customOnly));
      renderList();
    });

    container.querySelectorAll('[data-ex-cat]').forEach((chip) => {
      chip.addEventListener('click', () => {
        viewState.category = chip.dataset.exCat;
        viewState.limit = 60;
        container.querySelectorAll('[data-ex-cat]').forEach((c) => {
          const act = c === chip;
          c.classList.toggle('active', act);
          c.setAttribute('aria-pressed', String(act));
        });
        renderList();
      });
    });

    container.querySelectorAll('[data-ex-diff]').forEach((chip) => {
      chip.addEventListener('click', () => {
        viewState.difficulty = chip.dataset.exDiff;
        viewState.limit = 60;
        container.querySelectorAll('[data-ex-diff]').forEach((c) => {
          const act = c === chip;
          c.classList.toggle('active', act);
          c.setAttribute('aria-pressed', String(act));
        });
        renderList();
      });
    });

    renderList();
  };

  const renderList = () => {
    const countEl = container.querySelector('#ex-count-bar');
    const listEl = container.querySelector('#ex-results-list');
    if (!listEl || !countEl) return;

    const all = store.getAllExercises();
    const favs = store.getFavoriteIds();
    const filtered = filterExercises(all, { ...viewState, favoriteIds: favs });

    const hasActiveFilter =
      viewState.query ||
      viewState.category !== 'all' ||
      viewState.muscleGroup !== 'all' ||
      viewState.difficulty !== 'all' ||
      viewState.favoritesOnly ||
      viewState.customOnly;

    countEl.innerHTML = `
      <span>${t('showingOf', { a: Math.min(filtered.length, viewState.limit), b: filtered.length })}</span>
      ${hasActiveFilter ? `<button type="button" class="btn btn-xs btn-ghost" id="ex-reset-filters">${t('resetFilters')}</button>` : ''}
    `;

    countEl.querySelector('#ex-reset-filters')?.addEventListener('click', () => {
      viewState.query = '';
      viewState.category = 'all';
      viewState.muscleGroup = 'all';
      viewState.difficulty = 'all';
      viewState.favoritesOnly = false;
      viewState.customOnly = false;
      viewState.limit = 60;
      renderShell();
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="card empty-state">
          <h3>${t('noExercisesMatch')}</h3>
          <p>${t('noExercisesMatchHint')}</p>
          <button type="button" class="btn btn-soft btn-sm" id="ex-empty-custom">${icon('plus', { size: 15 })} ${t('createCustomExercise')}</button>
        </div>
      `;
      listEl.querySelector('#ex-empty-custom')?.addEventListener('click', () => {
        openCustomExerciseModal(null, { onSaved: () => renderShell() });
      });
      return;
    }

    const slice = filtered.slice(0, viewState.limit);
    listEl.innerHTML =
      slice
        .map((ex) => {
          const isFav = favs.has(ex.id);
          const primaryNames = (ex.primaryMuscles || []).map((m) => localizeMuscle(m, MUSCLE_MAP[m]?.label || m)).join(', ');
          const diffLabel = t(`diff_${ex.difficulty}`);
          return `
            <div class="ex-list-item">
              <button type="button" class="grow" style="text-align:start;" data-open-ex="${escapeHtml(ex.id)}">
                <div class="ex-list-name">
                  ${escapeHtml(localizeExerciseName(ex))}
                  ${ex.isCustom ? `<span class="badge badge-gold">${t('customBtn')}</span>` : ''}
                </div>
                <div class="ex-list-meta">${escapeHtml(primaryNames)} · ${escapeHtml(localizeEquipment(ex.equipment))} · ${escapeHtml(diffLabel)}</div>
              </button>
              <button type="button" class="icon-btn" style="color:${isFav ? 'var(--pr-gold)' : 'var(--text-muted)'};" data-fav-ex="${escapeHtml(ex.id)}" aria-pressed="${isFav}" aria-label="${isFav ? `Remove ${escapeHtml(localizeExerciseName(ex))} from saved` : `Save ${escapeHtml(localizeExerciseName(ex))} to favorites`}">
                ${icon('star', { size: 18, filled: isFav })}
              </button>
            </div>
          `;
        })
        .join('') +
      (filtered.length > viewState.limit
        ? `<button type="button" class="btn btn-secondary btn-block" id="ex-load-more">${t('loadMore', { n: filtered.length - viewState.limit })}</button>`
        : '');

    listEl.querySelectorAll('[data-open-ex]').forEach((btn) => {
      btn.addEventListener('click', () => openExerciseDetail(btn.dataset.openEx));
    });

    listEl.querySelectorAll('[data-fav-ex]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await store.toggleFavorite(btn.dataset.favEx);
        renderList();
      });
    });

    listEl.querySelector('#ex-load-more')?.addEventListener('click', () => {
      viewState.limit += 80;
      renderList();
    });
  };

  // Auto-refresh list if a custom exercise is edited or deleted from Exercise Detail sheet
  unsubCustom = store.subscribe((topic) => {
    if (topic === 'customExercises' && container.querySelector('#ex-results-list')) {
      renderShell();
    }
  });

  renderShell();
}
