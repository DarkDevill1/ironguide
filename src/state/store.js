/**
 * Central reactive application store backed by IndexedDB.
 * Every mutation persists immediately to IndexedDB so zero user data is lost.
 */

import {
  STORES,
  getAll,
  putItem,
  deleteItem,
  getMeta,
  setMeta,
  importDataset,
  clearAllStores,
} from '../db/database.js';
import { buildExerciseLookup, getAllExercises } from '../data/exercises/index.js';
import { getWorkoutStats, getPreviousExercisePerformance } from '../services/analytics.js';
import { restTimer } from '../services/timer.js';
import { setLanguage } from '../services/i18n.js';

export const DEFAULT_SETTINGS = {
  language: 'en', // 'en' | 'ar'
  theme: 'dark', // 'dark' | 'light' | 'system'
  unit: 'kg', // 'kg' | 'lb'
  beginnerMode: true,
  defaultRestSeconds: 90,
  autoStartRest: true,
  soundEnabled: true,
  vibrateEnabled: true,
  keepScreenAwake: true,
  trackRpe: false,
  weeklyGoal: 3,
  userGoal: 'general', // 'strength' | 'muscle' | 'fitness' | 'general'
};

class AppStore {
  constructor() {
    this.ready = false;
    this.workouts = [];
    this.routines = [];
    this.customExercises = [];
    this.measurements = [];
    this.settings = { ...DEFAULT_SETTINGS };
    this.exercisePrefs = {}; // { [exerciseId]: { restSeconds, pinnedNote, favorite } }
    this.activeWorkout = null;
    this.onboardingComplete = false;
    this.exerciseLookup = buildExerciseLookup([]);
    this.listeners = new Set();
    this._draftSaveTimer = null;
    this._finishingPromise = null;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(topic = 'all') {
    for (const fn of this.listeners) {
      try {
        fn(topic, this);
      } catch (err) {
        console.error('Store listener error:', err);
      }
    }
  }

  async init() {
    const [workouts, routines, customExercises, measurements, savedSettings, exercisePrefs, draft, onboardingComplete] =
      await Promise.all([
        getAll(STORES.WORKOUTS),
        getAll(STORES.ROUTINES),
        getAll(STORES.CUSTOM_EXERCISES),
        getAll(STORES.MEASUREMENTS),
        getMeta('settings', null),
        getMeta('exercisePrefs', {}),
        getMeta('activeWorkoutDraft', null),
        getMeta('onboardingComplete', false),
      ]);

    this.workouts = (workouts || []).sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0));
    this.routines = (routines || []).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    this.customExercises = customExercises || [];
    this.measurements = (measurements || []).sort((a, b) => (b.date || 0) - (a.date || 0));
    this.settings = { ...DEFAULT_SETTINGS, ...(savedSettings || {}) };
    this.exercisePrefs = exercisePrefs || {};
    this.activeWorkout = draft || this._recoverEmergencyDraft() || null;
    this.onboardingComplete = Boolean(onboardingComplete);
    this._rebuildExerciseLookup();
    this.applyTheme();
    setLanguage(this.settings.language || 'en');
    restTimer.configure({
      soundEnabled: this.settings.soundEnabled,
      vibrateEnabled: this.settings.vibrateEnabled,
    });
    this.ready = true;
    this.emit('init');
  }

  _rebuildExerciseLookup() {
    this.exerciseLookup = buildExerciseLookup(this.customExercises);
  }

  getAllExercises() {
    return getAllExercises(this.customExercises);
  }

  getExercise(id) {
    return this.exerciseLookup.get(id) || null;
  }

  getFavoriteIds() {
    const set = new Set();
    for (const [id, pref] of Object.entries(this.exercisePrefs)) {
      if (pref?.favorite) set.add(id);
    }
    return set;
  }

  getExerciseRestSeconds(exerciseId) {
    const pref = this.exercisePrefs[exerciseId];
    if (pref && typeof pref.restSeconds === 'number' && pref.restSeconds >= 5) {
      return pref.restSeconds;
    }
    const ex = this.getExercise(exerciseId);
    return ex?.defaultRestSeconds || this.settings.defaultRestSeconds || 90;
  }

  getExercisePinnedNote(exerciseId) {
    return this.exercisePrefs[exerciseId]?.pinnedNote || '';
  }

  async updateExercisePref(exerciseId, patch) {
    const current = this.exercisePrefs[exerciseId] || {};
    this.exercisePrefs[exerciseId] = { ...current, ...patch };
    await setMeta('exercisePrefs', this.exercisePrefs);
    this.emit('prefs');
  }

  async toggleFavorite(exerciseId) {
    const current = Boolean(this.exercisePrefs[exerciseId]?.favorite);
    await this.updateExercisePref(exerciseId, { favorite: !current });
    return !current;
  }

  applyTheme() {
    const pref = this.settings.theme || 'dark';
    let resolved = pref;
    if (pref === 'system') {
      const darkMedia = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      resolved = darkMedia ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', resolved);
    // Mirror to localStorage so index.html can restore the theme before first paint
    try {
      localStorage.setItem('ironguide_theme', pref);
    } catch {
      /* storage unavailable */
    }
    const meta = document.getElementById('theme-color-meta');
    if (meta) {
      meta.setAttribute('content', resolved === 'dark' ? '#0b1120' : '#f3f6fb');
    }
  }

  async updateSettings(patch) {
    this.settings = { ...this.settings, ...patch };
    await setMeta('settings', this.settings);
    this.applyTheme();
    setLanguage(this.settings.language || 'en');
    restTimer.configure({
      soundEnabled: this.settings.soundEnabled,
      vibrateEnabled: this.settings.vibrateEnabled,
    });
    this.emit('settings');
  }

  async completeOnboarding(settingsPatch = {}) {
    if (Object.keys(settingsPatch).length > 0) {
      await this.updateSettings(settingsPatch);
    }
    this.onboardingComplete = true;
    await setMeta('onboardingComplete', true);
    this.emit('onboarding');
  }

  /* ================= ACTIVE WORKOUT ================= */

  async startEmptyWorkout(name = 'Quick Workout') {
    restTimer.stop();
    const workout = {
      id: generateId('wk'),
      name,
      routineId: null,
      startedAt: Date.now(),
      note: '',
      exercises: [],
    };
    this.activeWorkout = workout;
    await this.saveActiveWorkoutNow();
    this.emit('activeWorkout');
    return workout;
  }

  async startWorkoutFromTemplate(template, { routineId = null } = {}) {
    restTimer.stop();
    const exercises = (template.exercises || []).map((item) => {
      const meta = this.getExercise(item.exerciseId);
      const prev = getPreviousExercisePerformance(this.workouts, item.exerciseId);
      // Separate working sets from warmups so warmups don't shift working weights down a row
      const prevWorking = (prev?.sets || []).filter((s) => s.type !== 'warmup');
      const prevSource = prevWorking.length > 0 ? prevWorking : prev?.sets || [];
      const setCount = Math.max(1, Number(item.sets) || 3);
      const restSec =
        item.restSeconds ||
        this.exercisePrefs[item.exerciseId]?.restSeconds ||
        meta?.defaultRestSeconds ||
        this.settings.defaultRestSeconds;

      const sets = [];
      for (let i = 0; i < setCount; i++) {
        const prevSet = prevSource[i] || null;
        sets.push({
          id: generateId('set'),
          type: 'normal',
          weight: prevSet?.weight ?? '',
          reps: prevSet?.reps ?? '',
          duration: prevSet?.duration ?? '',
          distance: prevSet?.distance ?? '',
          completed: false,
          touched: false,
        });
      }

      return {
        uid: generateId('wex'),
        exerciseId: item.exerciseId,
        name: meta?.name || item.name || item.exerciseId,
        trackingType: meta?.trackingType || item.trackingType || 'weight_reps',
        note: item.note || this.getExercisePinnedNote(item.exerciseId) || '',
        targetReps: item.targetReps || '',
        restSeconds: restSec,
        supersetGroup: item.supersetGroup || null,
        sets,
      };
    });

    const workout = {
      id: generateId('wk'),
      name: template.name || 'Workout',
      routineId,
      startedAt: Date.now(),
      note: '',
      exercises,
    };
    this.activeWorkout = workout;
    await this.saveActiveWorkoutNow();
    this.emit('activeWorkout');
    return workout;
  }

  async repeatPastWorkout(pastWorkout) {
    const template = {
      name: pastWorkout.name || 'Repeated Workout',
      exercises: (pastWorkout.exercises || []).map((ex) => ({
        exerciseId: ex.exerciseId,
        sets: Math.max(1, (ex.sets || []).length),
        restSeconds: ex.restSeconds,
        supersetGroup: ex.supersetGroup || null,
        note: ex.note || '',
      })),
    };
    return this.startWorkoutFromTemplate(template, { routineId: pastWorkout.routineId || null });
  }

  _recoverEmergencyDraft() {
    try {
      const raw = localStorage.getItem('ironguide_draft_emergency');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.id && Array.isArray(parsed.exercises) ? parsed : null;
    } catch {
      return null;
    }
  }

  _syncEmergencyDraft(draft) {
    try {
      if (draft) {
        localStorage.setItem('ironguide_draft_emergency', JSON.stringify(draft));
      } else {
        localStorage.removeItem('ironguide_draft_emergency');
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  scheduleActiveWorkoutSave() {
    this._syncEmergencyDraft(this.activeWorkout);
    if (this._draftSaveTimer) clearTimeout(this._draftSaveTimer);
    this._draftSaveTimer = setTimeout(() => {
      this.saveActiveWorkoutNow();
    }, 180);
  }

  async saveActiveWorkoutNow() {
    if (this._draftSaveTimer) {
      clearTimeout(this._draftSaveTimer);
      this._draftSaveTimer = null;
    }
    this._syncEmergencyDraft(this.activeWorkout);
    await setMeta('activeWorkoutDraft', this.activeWorkout);
  }

  async discardActiveWorkout() {
    this.activeWorkout = null;
    restTimer.stop();
    await this.saveActiveWorkoutNow();
    this.emit('activeWorkout');
  }

  async finishActiveWorkout() {
    if (this._finishingPromise) return this._finishingPromise;
    if (!this.activeWorkout) return null;

    this._finishingPromise = (async () => {
      const snapshot = this.activeWorkout;
      const endedAt = Date.now();
      const durationSeconds = Math.max(1, Math.round((endedAt - (snapshot.startedAt || endedAt)) / 1000));

      // Persist exercise custom rest times and pinned notes (allowing explicit clearing of old notes!)
      for (const ex of snapshot.exercises || []) {
        const currentPref = this.exercisePrefs[ex.exerciseId] || {};
        const nextPref = { ...currentPref };
        if (typeof ex.restSeconds === 'number') nextPref.restSeconds = ex.restSeconds;
        const trimmedNote = (ex.note || '').trim();
        if (trimmedNote) {
          nextPref.pinnedNote = trimmedNote;
        } else if ('pinnedNote' in nextPref) {
          delete nextPref.pinnedNote;
        }
        this.exercisePrefs[ex.exerciseId] = nextPref;
      }
      await setMeta('exercisePrefs', this.exercisePrefs);

      const completedWorkout = {
        ...snapshot,
        endedAt,
        durationSeconds,
        stats: getWorkoutStats({ ...snapshot, endedAt, durationSeconds }),
      };

      await putItem(STORES.WORKOUTS, completedWorkout);
      this.workouts = [completedWorkout, ...this.workouts.filter((w) => w.id !== completedWorkout.id)].sort(
        (a, b) => (b.startedAt || 0) - (a.startedAt || 0)
      );

      this.activeWorkout = null;
      restTimer.stop();
      await this.saveActiveWorkoutNow();
      this.emit('workouts');
      this.emit('activeWorkout');
      return completedWorkout;
    })();

    try {
      return await this._finishingPromise;
    } finally {
      this._finishingPromise = null;
    }
  }

  async saveWorkoutEdit(updatedWorkout) {
    const finalWorkout = {
      ...updatedWorkout,
      stats: getWorkoutStats(updatedWorkout),
    };
    await putItem(STORES.WORKOUTS, finalWorkout);
    this.workouts = [finalWorkout, ...this.workouts.filter((w) => w.id !== finalWorkout.id)].sort(
      (a, b) => (b.startedAt || 0) - (a.startedAt || 0)
    );
    this.emit('workouts');
    return finalWorkout;
  }

  async deleteWorkout(id) {
    await deleteItem(STORES.WORKOUTS, id);
    this.workouts = this.workouts.filter((w) => w.id !== id);
    this.emit('workouts');
  }

  /* ================= ROUTINES ================= */

  async saveRoutine(routine) {
    const record = {
      ...routine,
      id: routine.id || generateId('rt'),
      updatedAt: Date.now(),
    };
    await putItem(STORES.ROUTINES, record);
    this.routines = [record, ...this.routines.filter((r) => r.id !== record.id)].sort(
      (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
    );
    this.emit('routines');
    return record;
  }

  async deleteRoutine(id) {
    await deleteItem(STORES.ROUTINES, id);
    this.routines = this.routines.filter((r) => r.id !== id);
    this.emit('routines');
  }

  async updateRoutineFromWorkout(routineId, completedWorkout) {
    const existing = this.routines.find((r) => r.id === routineId);
    if (!existing) return null;
    const updated = {
      ...existing,
      exercises: (completedWorkout.exercises || []).map((ex) => ({
        exerciseId: ex.exerciseId,
        sets: Math.max(1, (ex.sets || []).length),
        targetReps: ex.targetReps || '',
        restSeconds: ex.restSeconds || this.getExerciseRestSeconds(ex.exerciseId),
        supersetGroup: ex.supersetGroup || null,
        note: ex.note || '',
      })),
    };
    return this.saveRoutine(updated);
  }

  /* ================= CUSTOM EXERCISES ================= */

  async saveCustomExercise(exercise) {
    const record = {
      ...exercise,
      id: exercise.id || generateId('custom-ex'),
      isCustom: true,
      updatedAt: Date.now(),
    };
    await putItem(STORES.CUSTOM_EXERCISES, record);
    this.customExercises = [record, ...this.customExercises.filter((e) => e.id !== record.id)];
    this._rebuildExerciseLookup();
    this.emit('customExercises');
    return record;
  }

  async deleteCustomExercise(id) {
    await deleteItem(STORES.CUSTOM_EXERCISES, id);
    this.customExercises = this.customExercises.filter((e) => e.id !== id);
    if (this.exercisePrefs[id]) {
      delete this.exercisePrefs[id];
      await setMeta('exercisePrefs', this.exercisePrefs);
    }
    this._rebuildExerciseLookup();
    this.emit('customExercises');
  }

  /* ================= BODY MEASUREMENTS ================= */

  async saveMeasurement(entry) {
    const record = {
      ...entry,
      id: entry.id || generateId('bm'),
      date: entry.date || Date.now(),
    };
    await putItem(STORES.MEASUREMENTS, record);
    this.measurements = [record, ...this.measurements.filter((m) => m.id !== record.id)].sort(
      (a, b) => (b.date || 0) - (a.date || 0)
    );
    this.emit('measurements');
    return record;
  }

  async deleteMeasurement(id) {
    await deleteItem(STORES.MEASUREMENTS, id);
    this.measurements = this.measurements.filter((m) => m.id !== id);
    this.emit('measurements');
  }

  /* ================= BACKUP IMPORT / RESET ================= */

  async importBackup(payload, mode = 'replace') {
    if (mode === 'replace') {
      restTimer.stop();
      this._syncEmergencyDraft(null);
    }
    await importDataset(payload, mode);
    await this.init();
  }

  async resetAllData() {
    this._syncEmergencyDraft(null);
    await clearAllStores();
    this.activeWorkout = null;
    restTimer.stop();
    await this.init();
  }
}

export function deepClone(obj) {
  if (typeof structuredClone === 'function') return structuredClone(obj);
  return JSON.parse(JSON.stringify(obj));
}

export function generateId(prefix = 'id') {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

export const store = new AppStore();
