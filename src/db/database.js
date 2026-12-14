/**
 * IndexedDB persistence layer for IronGuide.
 * Stores: workouts, routines, customExercises, measurements, meta
 */

const DB_NAME = 'ironguide_db';
const DB_VERSION = 1;

export const STORES = {
  WORKOUTS: 'workouts',
  ROUTINES: 'routines',
  CUSTOM_EXERCISES: 'customExercises',
  MEASUREMENTS: 'measurements',
  META: 'meta',
};

let dbPromise = null;

export function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains(STORES.WORKOUTS)) {
        const ws = db.createObjectStore(STORES.WORKOUTS, { keyPath: 'id' });
        ws.createIndex('startedAt', 'startedAt', { unique: false });
        ws.createIndex('routineId', 'routineId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.ROUTINES)) {
        const rs = db.createObjectStore(STORES.ROUTINES, { keyPath: 'id' });
        rs.createIndex('updatedAt', 'updatedAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.CUSTOM_EXERCISES)) {
        db.createObjectStore(STORES.CUSTOM_EXERCISES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.MEASUREMENTS)) {
        const ms = db.createObjectStore(STORES.MEASUREMENTS, { keyPath: 'id' });
        ms.createIndex('date', 'date', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.META)) {
        db.createObjectStore(STORES.META, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      db.onclose = () => {
        dbPromise = null;
      };
      resolve(db);
    };
    request.onblocked = () => {
      console.warn('IndexedDB upgrade blocked by another open tab.');
    };
    request.onerror = () => {
      dbPromise = null;
      reject(request.error || new Error('Failed to open IndexedDB'));
    };
  });
  return dbPromise;
}

function txPromise(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('IndexedDB transaction failed'));
    tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
  });
}

function reqPromise(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB request failed'));
  });
}

export async function getAll(storeName) {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readonly');
  const result = await reqPromise(tx.objectStore(storeName).getAll());
  return result || [];
}

export async function getById(storeName, key) {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readonly');
  return reqPromise(tx.objectStore(storeName).get(key));
}

export async function putItem(storeName, value) {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readwrite');
  tx.objectStore(storeName).put(value);
  await txPromise(tx);
  return value;
}

export async function deleteItem(storeName, key) {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readwrite');
  tx.objectStore(storeName).delete(key);
  await txPromise(tx);
}

export async function getMeta(key, defaultValue = null) {
  const row = await getById(STORES.META, key);
  return row ? row.value : defaultValue;
}

export async function setMeta(key, value) {
  return putItem(STORES.META, { key, value, updatedAt: Date.now() });
}

export async function clearAllStores() {
  const db = await openDB();
  const storeNames = Object.values(STORES);
  const tx = db.transaction(storeNames, 'readwrite');
  for (const name of storeNames) {
    tx.objectStore(name).clear();
  }
  await txPromise(tx);
}

/**
 * Atomic batch write across multiple stores for safe backup restore / merge.
 */
export async function importDataset(payload, mode = 'replace') {
  const db = await openDB();
  const storeNames = Object.values(STORES);

  // In merge mode, read existing local meta first so we never wipe local settings or exercisePrefs
  let existingSettings = null;
  let existingPrefs = null;
  if (mode === 'merge') {
    const readTx = db.transaction(STORES.META, 'readonly');
    const ms = readTx.objectStore(STORES.META);
    const [sRow, pRow] = await Promise.all([
      reqPromise(ms.get('settings')),
      reqPromise(ms.get('exercisePrefs')),
    ]);
    existingSettings = sRow?.value || null;
    existingPrefs = pRow?.value || null;
  }

  const tx = db.transaction(storeNames, 'readwrite');

  if (mode === 'replace') {
    for (const name of storeNames) {
      tx.objectStore(name).clear();
    }
  }

  for (const w of payload.workouts || []) {
    tx.objectStore(STORES.WORKOUTS).put(w);
  }
  for (const r of payload.routines || []) {
    tx.objectStore(STORES.ROUTINES).put(r);
  }
  for (const e of payload.customExercises || []) {
    tx.objectStore(STORES.CUSTOM_EXERCISES).put(e);
  }
  for (const m of payload.measurements || []) {
    tx.objectStore(STORES.MEASUREMENTS).put(m);
  }
  if (payload.meta && typeof payload.meta === 'object' && !Array.isArray(payload.meta)) {
    const metaStore = tx.objectStore(STORES.META);
    const allowedKeys = ['settings', 'exercisePrefs', 'onboardingComplete'];
    for (const key of allowedKeys) {
      if (!(key in payload.meta)) continue;
      let val = payload.meta[key];
      if (mode === 'merge') {
        if (key === 'settings' && existingSettings) {
          // Preserve local user settings while filling any missing defaults
          val = { ...val, ...existingSettings };
        } else if (key === 'exercisePrefs' && existingPrefs && val && typeof val === 'object') {
          const mergedPrefs = { ...val };
          for (const [exId, localPref] of Object.entries(existingPrefs)) {
            mergedPrefs[exId] = { ...(mergedPrefs[exId] || {}), ...localPref };
          }
          val = mergedPrefs;
        }
      }
      metaStore.put({ key, value: val, updatedAt: Date.now() });
    }
  }

  await txPromise(tx);
}
