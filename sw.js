const CACHE_VERSION = 'ironguide-v1.9.0';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './styles/tokens.css',
  './styles/base.css',
  './styles/views.css',
  './src/main.js',
  './src/state/store.js',
  './src/db/database.js',
  './src/data/taxonomy.js',
  './src/data/plans.js',
  './src/data/exercises/index.js',
  './src/data/exercises/chest_shoulders.js',
  './src/data/exercises/back_arms.js',
  './src/data/exercises/legs_glutes.js',
  './src/data/exercises/core_bodyweight.js',
  './src/data/exercises/cardio_conditioning.js',
  './src/data/exercises/stretching_mobility.js',
  './src/data/exercises/names_ar.js',
  './src/data/exercises/guide_ar.js',
  './src/data/exercises/guide_ar_chest_shoulders.js',
  './src/data/exercises/guide_ar_back_arms.js',
  './src/data/exercises/guide_ar_legs_glutes.js',
  './src/data/exercises/guide_ar_core_bodyweight.js',
  './src/data/exercises/guide_ar_cardio_conditioning.js',
  './src/data/exercises/guide_ar_stretching_mobility.js',
  './src/services/units.js',
  './src/services/analytics.js',
  './src/services/timer.js',
  './src/services/backup.js',
  './src/services/calculators.js',
  './src/services/i18n.js',
  './src/services/wakeLock.js',
  './src/components/icons.js',
  './src/components/modal.js',
  './src/components/toast.js',
  './src/components/charts.js',
  './src/components/calculatorsModal.js',
  './src/components/stopwatchModal.js',
  './src/components/exerciseDetail.js',
  './src/components/exercisePicker.js',
  './src/components/customExerciseModal.js',
  './src/components/restTimerBar.js',
  './src/components/onboarding.js',
  './src/views/homeView.js',
  './src/views/workoutView.js',
  './src/views/routineEditorView.js',
  './src/views/exercisesView.js',
  './src/views/historyView.js',
  './src/views/progressView.js',
  './src/views/settingsView.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fetchWithTimeout(request, timeoutMs = 2000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(request, { signal: controller.signal })
    .then((res) => {
      clearTimeout(timer);
      return res;
    })
    .catch((err) => {
      clearTimeout(timer);
      throw err;
    });
}

function isSafeCacheableResponse(res, { isNavigate = false } = {}) {
  if (!res || !res.ok || res.type !== 'basic') return false;
  if (isNavigate && res.redirected) return false;
  if (isNavigate) {
    const ct = res.headers.get('content-type') || '';
    if (ct && !ct.includes('text/html')) return false;
  }
  return true;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: aborting network-first (2s timeout) with captive-portal & 5xx guard -> cached index.html fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetchWithTimeout(request, 2000)
        .then((res) => {
          if (isSafeCacheableResponse(res, { isNavigate: true })) {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE_VERSION).then((c) => c.put('./index.html', copy)));
            return res;
          }
          return caches.match('./index.html').then((cached) => cached || res);
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || Response.error()))
    );
    return;
  }

  // Images / icons: cache-first
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request)
            .then((res) => {
              if (isSafeCacheableResponse(res)) {
                const copy = res.clone();
                event.waitUntil(caches.open(CACHE_VERSION).then((c) => c.put(request, copy)));
              }
              return res;
            })
            .catch(() => Response.error())
      )
    );
    return;
  }

  // Code / CSS / manifest: stale-while-revalidate so offline & Lie-Fi have zero waterfall delay while updates refresh cleanly in background
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetchWithTimeout(request, 3500)
        .then((res) => {
          if (isSafeCacheableResponse(res)) {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE_VERSION).then((c) => c.put(request, copy)));
            return res;
          }
          return cached || res;
        })
        .catch(() => cached || Response.error());

      if (cached) {
        event.waitUntil(networkFetch.catch(() => {}));
        return cached;
      }
      return networkFetch;
    })
  );
});
