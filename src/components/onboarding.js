/**
 * Guided Beginner Onboarding modal — respects current settings when re-run from Settings,
 * supports Skip, proper labels, ARIA states, responsive mobile layout, and full
 * English/Arabic localization (switching language re-renders the sheet in place,
 * preserving every choice made so far).
 */

import { store } from '../state/store.js';
import { t, setLanguage } from '../services/i18n.js';
import { openModal } from './modal.js';
import { icon } from './icons.js';

const GOALS = [
  { id: 'general', labelKey: 'goalGeneral' },
  { id: 'muscle', labelKey: 'goalMuscle' },
  { id: 'strength', labelKey: 'goalStrength' },
  { id: 'fitness', labelKey: 'goalFitness' },
];

export function openOnboardingModal({ onFinish = () => {} } = {}, draftOverride = null) {
  const isRerun = store.onboardingComplete;
  const draft = draftOverride || {
    language: store.settings.language || 'en',
    beginnerMode: isRerun ? Boolean(store.settings.beginnerMode) : true,
    unit: store.settings.unit || 'kg',
    weeklyGoal: store.settings.weeklyGoal || 3,
    userGoal: store.settings.userGoal || 'general',
  };

  openModal({
    title: isRerun ? t('obSetup') : t('obWelcome'),
    dismissible: isRerun,
    bodyHtml: `
      <div class="stack-md">
        <div class="row-between">
          <span class="field-label">Language / اللغة</span>
          <div class="segmented" style="width:154px;">
            <button type="button" class="segmented-btn ${draft.language === 'en' ? 'active' : ''}" aria-pressed="${draft.language === 'en'}" data-ob-lang="en">English</button>
            <button type="button" class="segmented-btn ${draft.language === 'ar' ? 'active' : ''}" aria-pressed="${draft.language === 'ar'}" data-ob-lang="ar">العربية</button>
          </div>
        </div>

        <div class="beginner-banner">${t('obPrivate')}</div>

        <div class="field">
          <div class="field-label" id="ob-exp-label">${t('obExperienceQ')}</div>
          <div class="stack-sm" role="radiogroup" aria-labelledby="ob-exp-label">
            <button type="button" class="card card-interactive" role="radio" aria-checked="${draft.beginnerMode}" data-exp="beginner" style="text-align:start;${draft.beginnerMode ? 'border-color:var(--accent);background:var(--accent-soft);' : ''}">
              <div class="row-between">
                <strong>${t('obBeginner')}</strong>
                <span class="badge badge-accent">${t('obRecommended')}</span>
              </div>
              <div class="small muted" style="margin-top:4px;">${t('obBeginnerDesc')}</div>
            </button>
            <button type="button" class="card card-interactive" role="radio" aria-checked="${!draft.beginnerMode}" data-exp="experienced" style="text-align:start;${!draft.beginnerMode ? 'border-color:var(--accent);background:var(--accent-soft);' : ''}">
              <strong>${t('obExperienced')}</strong>
              <div class="small muted" style="margin-top:4px;">${t('obExperiencedDesc')}</div>
            </button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(140px, 1fr));gap:12px;">
          <div class="field">
            <div class="field-label" id="ob-unit-label">${t('obUnitsQ')}</div>
            <div class="segmented" id="ob-unit" role="group" aria-labelledby="ob-unit-label">
              <button type="button" class="segmented-btn ${draft.unit === 'kg' ? 'active' : ''}" aria-pressed="${draft.unit === 'kg'}" data-unit="kg">kg / km</button>
              <button type="button" class="segmented-btn ${draft.unit === 'lb' ? 'active' : ''}" aria-pressed="${draft.unit === 'lb'}" data-unit="lb">lb / mi</button>
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="ob-goal-days">${t('obWeeklyGoalQ')}</label>
            <select id="ob-goal-days" class="select">
              ${[2, 3, 4, 5, 6]
                .map((n) => `<option value="${n}" ${draft.weeklyGoal === n ? 'selected' : ''}>${t('obDaysPerWeek', { n })}</option>`)
                .join('')}
            </select>
          </div>
        </div>

        <div class="field">
          <div class="field-label" id="ob-goal-label">${t('obGoalQ')}</div>
          <div class="chip-bar" role="radiogroup" aria-labelledby="ob-goal-label" style="flex-wrap:wrap;">
            ${GOALS.map(
              (g) => `<button type="button" class="chip ${draft.userGoal === g.id ? 'active' : ''}" role="radio" aria-checked="${draft.userGoal === g.id}" data-ob-goal="${g.id}">${t(g.labelKey)}</button>`
            ).join('')}
          </div>
        </div>
      </div>
    `,
    footerHtml: `
      ${!isRerun ? `<button type="button" class="btn btn-secondary" id="ob-skip">${t('skip')}</button>` : ''}
      <button type="button" class="btn btn-primary grow" id="ob-start">${icon('sparkles', { size: 17 })} ${isRerun ? t('obSaveSetup') : t('obStart')}</button>
    `,
    onMount({ bodyEl, footerEl, close }) {
      bodyEl.querySelectorAll('[data-ob-lang]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.dataset.obLang === draft.language) return;
          draft.language = btn.dataset.obLang;
          setLanguage(draft.language);
          // Re-render the whole sheet in the new language, keeping all choices.
          close();
          openOnboardingModal({ onFinish }, draft);
        });
      });

      bodyEl.querySelectorAll('[data-exp]').forEach((card) => {
        card.addEventListener('click', () => {
          draft.beginnerMode = card.dataset.exp === 'beginner';
          bodyEl.querySelectorAll('[data-exp]').forEach((c) => {
            const active = (c.dataset.exp === 'beginner') === draft.beginnerMode;
            c.setAttribute('aria-checked', String(active));
            c.style.borderColor = active ? 'var(--accent)' : '';
            c.style.background = active ? 'var(--accent-soft)' : '';
          });
        });
      });

      bodyEl.querySelectorAll('[data-unit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draft.unit = btn.dataset.unit;
          bodyEl.querySelectorAll('[data-unit]').forEach((b) => {
            const active = b.dataset.unit === draft.unit;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
          });
        });
      });

      bodyEl.querySelectorAll('[data-ob-goal]').forEach((chip) => {
        chip.addEventListener('click', () => {
          draft.userGoal = chip.dataset.obGoal;
          bodyEl.querySelectorAll('[data-ob-goal]').forEach((c) => {
            const active = c.dataset.obGoal === draft.userGoal;
            c.classList.toggle('active', active);
            c.setAttribute('aria-checked', String(active));
          });
        });
      });

      bodyEl.querySelector('#ob-goal-days')?.addEventListener('change', (e) => {
        draft.weeklyGoal = Number(e.target.value) || 3;
      });

      footerEl.querySelector('#ob-skip')?.addEventListener('click', async () => {
        await store.completeOnboarding({ language: draft.language });
        close();
        onFinish();
      });

      footerEl.querySelector('#ob-start')?.addEventListener('click', async () => {
        await store.completeOnboarding(draft);
        close();
        onFinish();
      });
    },
  });
}
