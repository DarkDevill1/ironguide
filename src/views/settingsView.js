/**
 * Settings, Guided Beginner Mode, Theme, Units, Rest Defaults, Backup Export & Import.
 */

import { store } from '../state/store.js';
import { restTimer } from '../services/timer.js';
import { buildBackupPayload, validateBackupJson, buildWorkoutsCSV, triggerFileDownload } from '../services/backup.js';
import { formatDuration, toDateKey } from '../services/units.js';
import { t } from '../services/i18n.js';
import { icon } from '../components/icons.js';
import { openModal, confirmDialog } from '../components/modal.js';
import { openRestPresetModal } from '../components/restTimerBar.js';
import { openPlateCalculatorModal, openWarmupCalculatorModal, openOneRepMaxModal } from '../components/calculatorsModal.js';
import { openOnboardingModal } from '../components/onboarding.js';
import { openBeginnerGlossaryModal } from './homeView.js';
import { escapeHtml, showToast } from '../components/toast.js';

export function renderSettingsView(container, { deferredInstallPrompt, onPromptInstall, onRerender }) {
  const s = store.settings;

  container.innerHTML = `
    <div class="stack-md">
      ${
        deferredInstallPrompt
          ? `<div class="card card-accent row-between">
              <div class="grow">
                <div style="font-weight:800;">${t('installTitle')}</div>
                <div class="small muted">${t('installDesc')}</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="set-install-pwa">${t('installBtn')}</button>
            </div>`
          : ''
      }

      <div class="card">
        <div class="section-head" style="margin-top:0;"><h2 class="section-title">${t('beginnerGuidance')}</h2></div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('guidedBeginnerMode')}</div>
            <div class="setting-desc">${t('guidedBeginnerDesc')}</div>
          </div>
          <button type="button" class="switch" role="switch" aria-checked="${s.beginnerMode}" id="set-beginner" aria-label="${t('guidedBeginnerMode')}"></button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('gymGlossaryTitle')}</div>
            <div class="setting-desc">${t('gymGlossaryDesc')}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="set-glossary">${t('open')}</button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('rerunWizard')}</div>
            <div class="setting-desc">${t('rerunWizardDesc')}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="set-onboarding">${t('launch')}</button>
        </div>
      </div>

      <div class="card">
        <div class="section-head" style="margin-top:0;"><h2 class="section-title">${t('appearanceUnits')}</h2></div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('languageTitle')}</div>
            <div class="setting-desc">${t('languageDesc')}</div>
          </div>
          <div class="segmented" style="width:154px;">
            <button type="button" class="segmented-btn ${(s.language || 'en') === 'en' ? 'active' : ''}" aria-pressed="${(s.language || 'en') === 'en'}" data-set-lang="en">English</button>
            <button type="button" class="segmented-btn ${s.language === 'ar' ? 'active' : ''}" aria-pressed="${s.language === 'ar'}" data-set-lang="ar">العربية</button>
          </div>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('themeTitle')}</div>
            <div class="setting-desc">${t('themeDesc')}</div>
          </div>
          <select id="set-theme" class="select" style="width:auto;min-height:38px;" aria-label="${t('themeTitle')}">
            <option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>${t('themeDark')}</option>
            <option value="light" ${s.theme === 'light' ? 'selected' : ''}>${t('themeLight')}</option>
            <option value="system" ${s.theme === 'system' ? 'selected' : ''}>${t('themeSystem')}</option>
          </select>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('unitsTitle')}</div>
            <div class="setting-desc">${t('unitsDesc')}</div>
          </div>
          <div class="segmented" style="width:140px;">
            <button type="button" class="segmented-btn ${s.unit === 'kg' ? 'active' : ''}" aria-pressed="${s.unit === 'kg'}" data-set-unit="kg">kg / km</button>
            <button type="button" class="segmented-btn ${s.unit === 'lb' ? 'active' : ''}" aria-pressed="${s.unit === 'lb'}" data-set-unit="lb">lb / mi</button>
          </div>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('goalTitle')}</div>
            <div class="setting-desc">${t('goalDesc')}</div>
          </div>
          <select id="set-user-goal" class="select" style="width:auto;min-height:38px;" aria-label="${t('goalTitle')}">
            <option value="general" ${s.userGoal === 'general' || !s.userGoal ? 'selected' : ''}>${t('goalGeneral')}</option>
            <option value="muscle" ${s.userGoal === 'muscle' ? 'selected' : ''}>${t('goalMuscle')}</option>
            <option value="strength" ${s.userGoal === 'strength' ? 'selected' : ''}>${t('goalStrength')}</option>
            <option value="fitness" ${s.userGoal === 'fitness' ? 'selected' : ''}>${t('goalFitness')}</option>
          </select>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('weeklyGoalTitle')}</div>
            <div class="setting-desc">${t('weeklyGoalDesc')}</div>
          </div>
          <select id="set-weekly-goal" class="select" style="width:auto;min-height:38px;" aria-label="${t('weeklyGoalTitle')}">
            ${[1, 2, 3, 4, 5, 6, 7].map((n) => `<option value="${n}" ${s.weeklyGoal === n ? 'selected' : ''}>${n} / ${t('wkUnit')}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="card">
        <div class="section-head" style="margin-top:0;"><h2 class="section-title">${t('restTimerSection')}</h2></div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('autoStartRest')}</div>
            <div class="setting-desc">${t('autoStartRestDesc')}</div>
          </div>
          <button type="button" class="switch" role="switch" aria-checked="${s.autoStartRest}" id="set-autorest" aria-label="${t('autoStartRest')}"></button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('defaultRestTitle')}</div>
            <div class="setting-desc">${t('defaultRestDesc')}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm mono" id="set-default-rest">${formatDuration(s.defaultRestSeconds || 90)}</button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('soundAlert')}</div>
            <div class="setting-desc">${t('soundAlertDesc')}</div>
          </div>
          <button type="button" class="switch" role="switch" aria-checked="${s.soundEnabled}" id="set-sound" aria-label="${t('soundAlert')}"></button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('vibrationAlert')}</div>
            <div class="setting-desc">${t('vibrationAlertDesc')}</div>
          </div>
          <button type="button" class="switch" role="switch" aria-checked="${s.vibrateEnabled}" id="set-vibrate" aria-label="${t('vibrationAlert')}"></button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('keepAwakeTitle')}</div>
            <div class="setting-desc">${t('keepAwakeDesc')}</div>
          </div>
          <button type="button" class="switch" role="switch" aria-checked="${s.keepScreenAwake !== false}" id="set-wakelock" aria-label="${t('keepAwakeTitle')}"></button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('trackRpeTitle')}</div>
            <div class="setting-desc">${t('trackRpeDesc')}</div>
          </div>
          <button type="button" class="switch" role="switch" aria-checked="${Boolean(s.trackRpe)}" id="set-rpe" aria-label="${t('trackRpeTitle')}"></button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('testTimerAlert')}</div>
            <div class="setting-desc">${t('testTimerAlertDesc')}</div>
          </div>
          <button type="button" class="btn btn-soft btn-sm" id="set-test-alert">${t('test')}</button>
        </div>
      </div>

      <div class="card">
        <div class="section-head" style="margin-top:0;"><h2 class="section-title">${t('gymToolsSection')}</h2></div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('plateCalcTitle')}</div>
            <div class="setting-desc">${t('plateCalcDesc')}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="set-plate-calc">${t('open')}</button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('warmupCalcTitle')}</div>
            <div class="setting-desc">${t('warmupCalcDesc')}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="set-warmup-calc">${t('open')}</button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="setting-title">${t('oneRmCalcTitle')}</div>
            <div class="setting-desc">${t('oneRmCalcDesc')}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="set-1rm-calc">${t('open')}</button>
        </div>
      </div>

      <div class="card">
        <div class="section-head" style="margin-top:0;"><h2 class="section-title">${t('backupSection')}</h2></div>
        <p class="small muted" style="margin:0 0 12px;">
          ${t('backupDesc')}
        </p>
        <div class="stack-sm">
          <button type="button" class="btn btn-primary btn-block" id="set-export-json">${icon('download', { size: 17 })} ${t('exportJson')}</button>
          <button type="button" class="btn btn-secondary btn-block" id="set-export-csv">${icon('download', { size: 17 })} ${t('exportCsv')}</button>
          <button type="button" class="btn btn-soft btn-block" id="set-import-json">${icon('upload', { size: 17 })} ${t('importJson')}</button>
          <input type="file" id="set-import-file" accept=".json,application/json" style="display:none;" />
        </div>
        <div class="small muted" style="margin-top:12px;">
          ${t('storedLocally', { w: store.workouts.length, r: store.routines.length, c: store.customExercises.length, m: store.measurements.length, t: store.getAllExercises().length })}
        </div>
      </div>

      <div class="card">
        <div class="section-head" style="margin-top:0;"><h2 class="section-title" style="color:var(--danger);">${t('dangerZone')}</h2></div>
        <button type="button" class="btn btn-danger btn-block" id="set-reset-all">${icon('trash', { size: 17 })} ${t('eraseAllData')}</button>
      </div>
    </div>
  `;

  container.querySelector('#set-install-pwa')?.addEventListener('click', () => {
    if (onPromptInstall) onPromptInstall();
  });

  const bindSwitch = (id, key) => {
    container.querySelector(id)?.addEventListener('click', async () => {
      await store.updateSettings({ [key]: !store.settings[key] });
      onRerender();
    });
  };
  bindSwitch('#set-beginner', 'beginnerMode');
  bindSwitch('#set-autorest', 'autoStartRest');
  bindSwitch('#set-sound', 'soundEnabled');
  bindSwitch('#set-vibrate', 'vibrateEnabled');
  bindSwitch('#set-wakelock', 'keepScreenAwake');
  bindSwitch('#set-rpe', 'trackRpe');

  container.querySelector('#set-glossary')?.addEventListener('click', openBeginnerGlossaryModal);
  container.querySelector('#set-onboarding')?.addEventListener('click', () => {
    openOnboardingModal({ onFinish: onRerender });
  });

  container.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const lang = btn.dataset.setLang;
      await store.updateSettings({ language: lang });
      showToast(lang === 'ar' ? 'تم التبديل إلى العربية (RTL)' : 'Switched to English (LTR)');
      onRerender();
    });
  });

  container.querySelector('#set-theme')?.addEventListener('change', async (e) => {
    await store.updateSettings({ theme: e.target.value });
    onRerender();
  });

  container.querySelectorAll('[data-set-unit]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await store.updateSettings({ unit: btn.dataset.setUnit });
      showToast(`Switched to ${btn.dataset.setUnit === 'lb' ? 'Imperial (lb / mi)' : 'Metric (kg / km)'}`);
      onRerender();
    });
  });

  container.querySelector('#set-weekly-goal')?.addEventListener('change', async (e) => {
    await store.updateSettings({ weeklyGoal: Number(e.target.value) || 3 });
    showToast(t('weeklyGoalUpdated'));
  });

  container.querySelector('#set-user-goal')?.addEventListener('change', async (e) => {
    await store.updateSettings({ userGoal: e.target.value });
    showToast(t('goalTitle') + ': ' + e.target.selectedOptions[0].textContent);
  });

  container.querySelector('#set-default-rest')?.addEventListener('click', () => {
    openRestPresetModal({
      title: t('defaultRestTitle'),
      currentSeconds: store.settings.defaultRestSeconds || 90,
      async onSelect(sec) {
        await store.updateSettings({ defaultRestSeconds: sec });
        onRerender();
      },
    });
  });

  container.querySelector('#set-test-alert')?.addEventListener('click', () => {
    restTimer.testAlert();
    showToast(t('testAlertPlayed'));
  });

  container.querySelector('#set-plate-calc')?.addEventListener('click', () => openPlateCalculatorModal());
  container.querySelector('#set-warmup-calc')?.addEventListener('click', () => openWarmupCalculatorModal());
  container.querySelector('#set-1rm-calc')?.addEventListener('click', () => openOneRepMaxModal());

  container.querySelector('#set-export-json')?.addEventListener('click', () => {
    const payload = buildBackupPayload({
      workouts: store.workouts,
      routines: store.routines,
      customExercises: store.customExercises,
      measurements: store.measurements,
      settings: store.settings,
      exercisePrefs: store.exercisePrefs,
    });
    const stamp = toDateKey(Date.now());
    triggerFileDownload(JSON.stringify(payload, null, 2), `ironguide-backup-${stamp}.json`, 'application/json');
    showToast(t('backupDownloaded'), { type: 'success' });
  });

  container.querySelector('#set-export-csv')?.addEventListener('click', () => {
    if (store.workouts.length === 0) {
      showToast(t('csvNeedsWorkout'), { type: 'error' });
      return;
    }
    const csv = buildWorkoutsCSV(store.workouts, store.exerciseLookup, store.settings.unit);
    const stamp = toDateKey(Date.now());
    triggerFileDownload(csv, `ironguide-workouts-${stamp}.csv`, 'text/csv;charset=utf-8');
    showToast(t('csvExported'), { type: 'success' });
  });

  const fileInput = container.querySelector('#set-import-file');
  container.querySelector('#set-import-json')?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    fileInput.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const result = validateBackupJson(text);
      if (!result.valid) {
        showToast(result.error, { type: 'error', duration: 4500 });
        return;
      }
      openImportPreviewModal(result, onRerender);
    } catch {
      showToast(t('fileReadFailed'), { type: 'error' });
    }
  });

  container.querySelector('#set-reset-all')?.addEventListener('click', async () => {
    const ok = await confirmDialog({
      title: t('eraseTitle'),
      message: t('eraseMsg'),
      confirmLabel: t('eraseConfirm'),
      cancelLabel: t('cancel'),
      danger: true,
    });
    if (ok) {
      await store.resetAllData();
      showToast(t('dataErased'));
      onRerender();
    }
  });
}

function openImportPreviewModal(result, onDone) {
  const { summary, payload } = result;
  openModal({
    title: t('importTitle'),
    bodyHtml: `
      <div class="stack-md">
        <div class="callout callout-info">
          <strong>${t('backupValidated')}</strong>
          ${summary.exportedAt ? `<div class="small muted">${escapeHtml(t('exportedAt', { d: new Date(summary.exportedAt).toLocaleString() }))}</div>` : ''}
        </div>
        <div class="pr-grid">
          <div class="pr-box"><div class="pr-box-label">${t('workouts')}</div><div class="pr-box-val">${summary.workouts}</div></div>
          <div class="pr-box"><div class="pr-box-label">${t('routinesLabel')}</div><div class="pr-box-val">${summary.routines}</div></div>
          <div class="pr-box"><div class="pr-box-label">${t('customExercisesLabel')}</div><div class="pr-box-val">${summary.customExercises}</div></div>
          <div class="pr-box"><div class="pr-box-label">${t('measurementsLabel')}</div><div class="pr-box-val">${summary.measurements}</div></div>
        </div>
        <p class="small muted" style="margin:0;">${t('mergeReplaceHint')}</p>
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary grow" data-imp="merge">${t('mergeBtn')}</button>
      <button type="button" class="btn btn-primary grow" data-imp="replace">${t('replaceAllBtn')}</button>
    `,
    onMount({ footerEl, close }) {
      let busy = false;
      footerEl.querySelectorAll('[data-imp]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          if (busy) return;
          const mode = btn.dataset.imp;
          if (mode === 'replace' && store.activeWorkout) {
            const ok = await confirmDialog({
              title: t('activeReplaceTitle'),
              message: t('activeReplaceMsg', { name: store.activeWorkout.name }),
              confirmLabel: t('replaceAllBtn'),
              cancelLabel: t('cancel'),
              danger: true,
            });
            if (!ok) return;
          }
          busy = true;
          footerEl.querySelectorAll('[data-imp]').forEach((b) => (b.disabled = true));
          try {
            await store.importBackup(payload, mode);
            showToast(mode === 'merge' ? t('backupMerged') : t('backupRestored'), { type: 'success' });
            close();
            onDone();
          } catch {
            showToast(t('importFailed'), { type: 'error' });
            busy = false;
            footerEl.querySelectorAll('[data-imp]').forEach((b) => (b.disabled = false));
          }
        });
      });
    },
  });
}
