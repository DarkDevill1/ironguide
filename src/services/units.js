/**
 * Unit conversion and formatting utilities.
 * Internal canonical storage always uses metric (kg, km, cm, seconds)
 * so switching display units never corrupts historical data.
 */

import { getLanguage } from './i18n.js';

const KG_TO_LB = 2.2046226218;
const KM_TO_MI = 0.6213711922;
const CM_TO_IN = 0.3937007874;
const M_TO_YD = 1.0936132983;

export function kgToDisplay(kg, unit = 'kg') {
  if (kg === null || kg === undefined || kg === '' || Number.isNaN(Number(kg))) return '';
  const val = Number(kg);
  if (unit === 'lb') return roundTo(val * KG_TO_LB, 2);
  return roundTo(val, 2);
}

export function displayToKg(val, unit = 'kg') {
  if (val === null || val === undefined || val === '' || Number.isNaN(Number(val))) return null;
  const num = Number(val);
  if (num < 0) return 0;
  if (unit === 'lb') return roundTo(num / KG_TO_LB, 4);
  return roundTo(num, 3);
}

export function kmToDisplay(km, unit = 'kg') {
  if (km === null || km === undefined || km === '' || Number.isNaN(Number(km))) return '';
  const val = Number(km);
  if (unit === 'lb') return roundTo(val * KM_TO_MI, 2);
  return roundTo(val, 2);
}

export function displayToKm(val, unit = 'kg') {
  if (val === null || val === undefined || val === '' || Number.isNaN(Number(val))) return null;
  const num = Number(val);
  if (num < 0) return 0;
  if (unit === 'lb') return roundTo(num / KM_TO_MI, 4);
  return roundTo(num, 4);
}

/**
 * Short-distance carry/sled conversions (stored canonically in km so all distance records remain unified).
 */
export function kmToShortDisplay(km, unit = 'kg') {
  if (km === null || km === undefined || km === '' || Number.isNaN(Number(km))) return '';
  const meters = Number(km) * 1000;
  if (unit === 'lb') return roundTo(meters * M_TO_YD, 1);
  return roundTo(meters, 1);
}

export function shortDisplayToKm(val, unit = 'kg') {
  if (val === null || val === undefined || val === '' || Number.isNaN(Number(val))) return null;
  const num = Number(val);
  if (num < 0) return 0;
  const meters = unit === 'lb' ? num / M_TO_YD : num;
  return roundTo(meters / 1000, 5);
}

export function shortDistanceLabel(unit = 'kg') {
  return unit === 'lb' ? 'yd' : 'm';
}

export function formatShortDistance(km, unit = 'kg') {
  if (km === null || km === undefined || km === '' || Number.isNaN(Number(km))) return '—';
  return `${formatNumber(kmToShortDisplay(km, unit))} ${shortDistanceLabel(unit)}`;
}

export function cmToDisplay(cm, unit = 'kg') {
  if (cm === null || cm === undefined || cm === '' || Number.isNaN(Number(cm))) return '';
  const val = Number(cm);
  if (unit === 'lb') return roundTo(val * CM_TO_IN, 1);
  return roundTo(val, 1);
}

export function displayToCm(val, unit = 'kg') {
  if (val === null || val === undefined || val === '' || Number.isNaN(Number(val))) return null;
  const num = Number(val);
  if (num < 0) return 0;
  if (unit === 'lb') return roundTo(num / CM_TO_IN, 2);
  return roundTo(num, 2);
}

export function weightLabel(unit = 'kg') {
  return unit === 'lb' ? 'lb' : 'kg';
}

export function distanceLabel(unit = 'kg') {
  return unit === 'lb' ? 'mi' : 'km';
}

export function lengthLabel(unit = 'kg') {
  return unit === 'lb' ? 'in' : 'cm';
}

export function formatWeight(kg, unit = 'kg') {
  if (kg === null || kg === undefined || kg === '' || Number.isNaN(Number(kg))) return '—';
  const v = kgToDisplay(kg, unit);
  return `${formatNumber(v)} ${weightLabel(unit)}`;
}

export function formatVolume(kg, unit = 'kg') {
  if (!kg || Number.isNaN(Number(kg))) return `0 ${weightLabel(unit)}`;
  const v = unit === 'lb' ? Number(kg) * KG_TO_LB : Number(kg);
  if (v >= 10000) return `${(v / 1000).toFixed(1)}k ${weightLabel(unit)}`;
  return `${Math.round(v).toLocaleString()} ${weightLabel(unit)}`;
}

export function formatDistance(km, unit = 'kg') {
  if (km === null || km === undefined || km === '' || Number.isNaN(Number(km))) return '—';
  const v = kmToDisplay(km, unit);
  return `${formatNumber(v)} ${distanceLabel(unit)}`;
}

export function formatDuration(totalSeconds) {
  if (totalSeconds === null || totalSeconds === undefined || Number.isNaN(Number(totalSeconds))) {
    return '0:00';
  }
  const sec = Math.max(0, Math.round(Number(totalSeconds)));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatDurationHuman(totalSeconds) {
  const sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s > 0 && m < 5 ? `${s}s` : ''}`.trim();
  return `${s}s`;
}

/**
 * Parses flexible time input strings like "1:30", "45", "1:05:00" into seconds.
 */
export function parseDurationInput(str) {
  if (str === null || str === undefined) return null;
  // Normalize Arabic-Indic (٠-٩) and Extended Arabic-Indic (۰-۹) digits to ASCII
  const normalized = String(str)
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  const trimmed = normalized.trim();
  if (!trimmed) return null;
  if (/^\d+$/.test(trimmed)) {
    return parseInt(trimmed, 10);
  }
  const rawParts = trimmed.split(':');
  if (rawParts.length < 2 || rawParts.length > 3) return null;
  if (rawParts.some((p) => !/^\d+$/.test(p.trim()))) return null;
  const parts = rawParts.map((p) => parseInt(p.trim(), 10));
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return parts[0] * 3600 + parts[1] * 60 + parts[2];
}

export function roundTo(num, decimals = 1) {
  const f = 10 ** decimals;
  return Math.round((num + Number.EPSILON) * f) / f;
}

export function formatNumber(num) {
  if (num === '' || num === null || num === undefined || Number.isNaN(Number(num))) return '—';
  const n = Number(num);
  return Number.isInteger(n) ? String(n) : String(roundTo(n, 2));
}

export function formatDateShort(ts) {
  const d = new Date(ts);
  const locale = getLanguage() === 'ar' ? 'ar' : undefined;
  return d.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
}

export function formatDateFull(ts) {
  const d = new Date(ts);
  const locale = getLanguage() === 'ar' ? 'ar' : undefined;
  return d.toLocaleDateString(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function toDateKey(ts) {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
