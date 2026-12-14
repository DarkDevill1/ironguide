/**
 * IronGuide App Bootstrap, Router, Sticky Header, Bottom Navigation, and PWA Lifecycle.
 */

import { store } from './state/store.js';
import { t } from './services/i18n.js';
import { icon } from './components/icons.js';
import { initRestTimerBar, openRestPresetModal } from './components/restTimerBar.js';
import { openOnboardingModal } from './components/onboarding.js';
import { showToast } from './components/toast.js';
import { renderHomeView } from './views/homeView.js';
import { renderWorkoutView, cleanupWorkoutView } from './views/workoutView.js';
import { renderRoutineEditorView } from './views/routineEditorView.js';
import { renderExercisesView } from './views/exercisesView.js';
import { renderHistoryView } from './views/historyView.js';
import { renderProgressView } from './views/progressView.js';
import { renderSettingsView } from './views/settingsView.js';

const NAV_TABS = [
  { id: 'home', labelKey: 'navWorkout', iconName: 'home' },
  { id: 'exercises', labelKey: 'navExercises', iconName: 'book' },
  { id: 'history', labelKey: 'navHistory', iconName: 'calendar' },
  { id: 'progress', labelKey: 'navProgress', iconName: 'chart' },
  { id: 'settings', labelKey: 'navSettings', iconName: 'settings' },
];

let currentRoute = 'home';
let routeParams = {};
let deferredInstallPrompt = null;

// Capture Android PWA install prompt synchronously before async DB hydration
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (store.ready && currentRoute === 'settings') renderApp();
});

const headerEl = document.getElementById('app-header');
const mainEl = document.getElementById('main-content');
const navEl = document.getElementById('bottom-nav');

function navigate(route, params = {}) {
  if (currentRoute === 'workout' && route !== 'workout') {
    cleanupWorkoutView();
  }
  const prevRoute = currentRoute;
  currentRoute = route;
  routeParams = params;
  if (window.location.hash !== `#${route}`) {
    // Push history entry when entering sub-views so Android hardware Back returns to Home/History instead of exiting PWA
    if ((route === 'workout' || route === 'routine-editor') && prevRoute !== route) {
      history.pushState({ route }, '', `#${route}`);
    } else {
      history.replaceState({ route }, '', `#${route}`);
    }
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderHeader() {
  const titles = {
    home: t('appName'),
    workout: routeParams.editWorkoutId ? t('titleEditWorkout') : t('titleActiveWorkout'),
    'routine-editor': routeParams.routineId ? t('titleEditRoutine') : t('titleNewRoutine'),
    exercises: `${t('navExercises')} (${store.getAllExercises().length})`,
    history: t('navHistory'),
    progress: t('navProgress'),
    settings: t('navSettings'),
  };

  const showBack = currentRoute === 'workout' || currentRoute === 'routine-editor';
  const beginnerPill =
    store.settings.beginnerMode && currentRoute !== 'workout' && currentRoute !== 'routine-editor'
      ? `<span class="badge badge-secondary" title="Guided Beginner Mode is active">${t('guidedBadge')}</span>`
      : '';

  headerEl.innerHTML = `
    <div class="header-left">
      ${
        showBack
          ? `<button type="button" class="icon-btn" id="hdr-back-btn" aria-label="Go back">${icon('chevronLeft', { size: 22, className: 'icon-dir' })}</button>`
          : `<img src="./assets/icon.svg" alt="" width="28" height="28" style="border-radius:7px;" />`
      }
      <h1 class="header-title">${titles[currentRoute] || t('appName')}</h1>
      ${beginnerPill}
    </div>
    <div class="header-right">
      <button type="button" class="icon-btn" id="hdr-timer-btn" aria-label="${t('restTimer')}" title="${t('restTimer')}">
        ${icon('clock', { size: 20 })}
      </button>
    </div>
  `;

  headerEl.querySelector('#hdr-back-btn')?.addEventListener('click', () => {
    if (currentRoute === 'workout' && routeParams.editWorkoutId) {
      navigate('history');
    } else {
      navigate('home');
    }
  });

  headerEl.querySelector('#hdr-timer-btn')?.addEventListener('click', () => {
    openRestPresetModal({ currentSeconds: store.settings.defaultRestSeconds || 90 });
  });
}

function renderBottomNav() {
  const activeTab = currentRoute === 'workout' || currentRoute === 'routine-editor' ? 'home' : currentRoute;
  const hasActiveWk = Boolean(store.activeWorkout);

  navEl.innerHTML = NAV_TABS.map(
    (tab) => `
      <button type="button" class="nav-item ${activeTab === tab.id ? 'active' : ''}" data-nav="${tab.id}" aria-current="${activeTab === tab.id ? 'page' : 'false'}" ${tab.id === 'home' && hasActiveWk ? `aria-label="${t('navWorkout')} (${t('workoutInProgress')})"` : ''}>
        ${icon(tab.iconName, { size: 22 })}
        <span>${t(tab.labelKey)}</span>
        ${tab.id === 'home' && hasActiveWk ? '<span class="nav-dot" aria-hidden="true"></span>' : ''}
      </button>
    `
  ).join('');

  navEl.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav;
      if (target === 'home' && store.activeWorkout && currentRoute === 'home') {
        navigate('workout');
      } else {
        navigate(target);
      }
    });
  });
}

function renderApp() {
  mainEl.removeAttribute('aria-busy');
  renderHeader();
  renderBottomNav();

  switch (currentRoute) {
    case 'workout':
      renderWorkoutView(mainEl, { navigate, editWorkoutId: routeParams.editWorkoutId || null });
      break;
    case 'routine-editor':
      renderRoutineEditorView(mainEl, { navigate, routineId: routeParams.routineId || null });
      break;
    case 'exercises':
      renderExercisesView(mainEl, { navigate });
      break;
    case 'history':
      renderHistoryView(mainEl, { navigate });
      break;
    case 'progress':
      renderProgressView(mainEl, { navigate });
      break;
    case 'settings':
      renderSettingsView(mainEl, {
        deferredInstallPrompt,
        onPromptInstall: async () => {
          if (!deferredInstallPrompt) return;
          try {
            deferredInstallPrompt.prompt();
            const { outcome } = await deferredInstallPrompt.userChoice;
            if (outcome === 'accepted') {
              showToast('IronGuide installed!', { type: 'success' });
            }
          } catch {
            showToast('Install prompt could not be opened.', { type: 'error' });
          }
          deferredInstallPrompt = null;
          renderApp();
        },
        onRerender: () => renderApp(),
      });
      break;
    default:
      renderHomeView(mainEl, { navigate });
      break;
  }
}

async function bootstrap() {
  try {
    await store.init();
  } catch (err) {
    console.error('Failed to initialize IndexedDB:', err);
    mainEl.innerHTML = `
      <div class="card empty-state">
        <h3>Storage Unavailable</h3>
        <p>IronGuide needs IndexedDB storage to save your workouts offline. Please ensure private browsing isn't blocking local storage.</p>
      </div>
    `;
    return;
  }

  initRestTimerBar();

  // Handle PWA shortcut deep links
  const hash = (window.location.hash || '').replace(/^#/, '');
  if (hash === 'workout-new') {
    if (!store.activeWorkout) {
      await store.startEmptyWorkout('Quick Workout');
    }
    currentRoute = 'workout';
  } else if (['home', 'exercises', 'history', 'progress', 'settings', 'workout'].includes(hash)) {
    currentRoute = hash;
  }

  // Keep system theme synced when theme === 'system'
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (store.settings.theme === 'system') store.applyTheme();
    });
  }

  // Register Service Worker for 100% offline support (handle both before and after load event)
  if ('serviceWorker' in navigator) {
    const registerSW = () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service worker registration failed:', err);
      });
    };
    if (document.readyState === 'complete') {
      registerSW();
    } else {
      window.addEventListener('load', registerSW, { once: true });
    }
  }

  // Flush active workout draft immediately if app backgrounds or closes
  const flushDraft = () => {
    if (store.activeWorkout) {
      store.saveActiveWorkoutNow().catch(() => {});
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushDraft();
  });
  window.addEventListener('pagehide', flushDraft);

  // WAI-ARIA keyboard ArrowLeft / ArrowRight navigation across all [role="tablist"] controls (RTL-aware)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const active = document.activeElement;
    if (!active || active.getAttribute('role') !== 'tab') return;
    const tablist = active.closest('[role="tablist"]');
    if (!tablist) return;
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const idx = tabs.indexOf(active);
    if (idx === -1 || tabs.length < 2) return;
    e.preventDefault();
    const isRtl = document.documentElement.dir === 'rtl';
    const delta = (e.key === 'ArrowRight' ? 1 : -1) * (isRtl ? -1 : 1);
    const next = tabs[(idx + delta + tabs.length) % tabs.length];
    next.focus();
    next.click();
  });

  // Handle browser Back/Forward & external hash navigation
  window.addEventListener('hashchange', () => {
    const nextHash = (window.location.hash || '').replace(/^#/, '');
    if (['home', 'exercises', 'history', 'progress', 'settings', 'workout'].includes(nextHash) && nextHash !== currentRoute) {
      if (currentRoute === 'workout' && nextHash !== 'workout') cleanupWorkoutView();
      currentRoute = nextHash;
      routeParams = {};
      renderApp();
    }
  });

  // Re-render nav dot when activeWorkout changes
  store.subscribe((topic) => {
    if (topic === 'activeWorkout' || topic === 'customExercises') {
      renderBottomNav();
      renderHeader();
    }
  });

  renderApp();

  // First-time guided welcome onboarding
  if (!store.onboardingComplete && store.workouts.length === 0 && !store.activeWorkout) {
    openOnboardingModal({
      onFinish: () => renderApp(),
    });
  }
}

bootstrap();
