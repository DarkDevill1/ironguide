/**
 * Lightweight, zero-dependency crisp SVG charts (Line/Area + Vertical Bar).
 */

import { formatDateShort, formatNumber } from '../services/units.js';
import { escapeHtml } from './toast.js';

/**
 * Renders a smooth responsive SVG line + area chart.
 * points: Array<{ date: number, value: number }>
 */
export function renderLineChartSVG(points, { unitLabel = '', height = 180, emptyText = 'Log at least 2 sessions to see a trend chart.' } = {}) {
  if (!points || points.length === 0) {
    return `<div class="empty-state" style="padding:24px 12px;"><p style="margin:0;">${escapeHtml(emptyText)}</p></div>`;
  }

  const width = 360;
  const padTop = 18;
  const padRight = 14;
  const padBottom = 28;
  const padLeft = 44;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const vals = points.map((p) => Number(p.value) || 0);
  let minV = Math.min(...vals);
  let maxV = Math.max(...vals);
  if (minV === maxV) {
    const delta = minV === 0 ? 5 : Math.max(1, Math.round(minV * 0.1));
    minV = Math.max(0, Math.floor(minV - delta));
    maxV = Math.ceil(maxV + delta);
  } else {
    const pad = (maxV - minV) * 0.12;
    minV = Math.max(0, Math.floor((minV - pad) * 2) / 2);
    maxV = Math.ceil((maxV + pad) * 2) / 2;
  }

  const xFor = (i) => (points.length === 1 ? padLeft + plotW / 2 : padLeft + (i / (points.length - 1)) * plotW);
  const yFor = (v) => padTop + plotH - ((v - minV) / (maxV - minV)) * plotH;

  const coords = points.map((p, i) => ({ x: xFor(i), y: yFor(Number(p.value) || 0), ...p, value: Number(p.value) || 0 }));
  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const areaPath = coords.length > 1
    ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
    : '';

  const yTicks = [minV, (minV + maxV) / 2, maxV];
  const gridLines = yTicks
    .map((tick) => {
      const y = yFor(tick).toFixed(1);
      return `
        <line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" />
        <text x="${padLeft - 6}" y="${Number(y) + 4}" text-anchor="end" fill="var(--text-muted)" font-size="10">${formatNumber(tick)}</text>
      `;
    })
    .join('');

  const xLabelIndices = points.length <= 3
    ? points.map((_, i) => i)
    : [0, Math.floor((points.length - 1) / 2), points.length - 1];

  const xLabels = [...new Set(xLabelIndices)]
    .map((idx, pos, arr) => {
      const c = coords[idx];
      const anchor = arr.length === 1 ? 'middle' : pos === 0 ? 'start' : pos === arr.length - 1 ? 'end' : 'middle';
      return `<text x="${c.x.toFixed(1)}" y="${height - 6}" text-anchor="${anchor}" fill="var(--text-muted)" font-size="10">${escapeHtml(formatDateShort(c.date))}</text>`;
    })
    .join('');

  const dots = coords
    .map(
      (c) =>
        `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="var(--accent)" stroke="var(--bg-surface)" stroke-width="2"><title>${escapeHtml(formatDateShort(c.date))}: ${formatNumber(c.value)} ${escapeHtml(unitLabel)}</title></circle>`
    )
    .join('');

  const gradId = `lg-${Math.random().toString(36).slice(2, 8)}`;
  return `
    <div class="chart-wrap">
      <svg class="chart-svg" direction="ltr" viewBox="0 0 ${width} ${height}" role="img" aria-label="Progression trend chart">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.35" />
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${areaPath ? `<path d="${areaPath}" fill="url(#${gradId})" />` : ''}
        ${coords.length > 1 ? `<path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />` : ''}
        ${dots}
        ${xLabels}
      </svg>
    </div>
  `;
}

/**
 * Renders a vertical bar chart (e.g. weekly workouts or weekly volume).
 * items: Array<{ label: string, value: number }>
 */
export function renderBarChartSVG(items, { height = 165, valueFormatter = formatNumber } = {}) {
  if (!items || items.length === 0) return '';
  const width = 360;
  const padTop = 20;
  const padRight = 10;
  const padBottom = 26;
  const padLeft = 10;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxV = Math.max(1, ...items.map((d) => Number(d.value) || 0));
  const step = plotW / items.length;
  const barW = Math.min(28, step * 0.56);

  const bars = items
    .map((item, i) => {
      const val = Number(item.value) || 0;
      const barH = Math.max(val > 0 ? 4 : 0, (val / maxV) * plotH);
      const x = padLeft + i * step + (step - barW) / 2;
      const y = padTop + plotH - barH;
      const cx = x + barW / 2;
      const showLabel =
        items.length <= 5 ||
        i === items.length - 1 ||
        (i % 2 === 0 && i < items.length - 2);
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="5" fill="${val > 0 ? 'var(--accent)' : 'var(--bg-surface-2)'}" />
        ${val > 0 ? `<text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="var(--text-secondary)" font-size="9.5" font-weight="700">${escapeHtml(valueFormatter(val))}</text>` : ''}
        ${showLabel ? `<text x="${cx.toFixed(1)}" y="${height - 6}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">${escapeHtml(item.label)}</text>` : ''}
      `;
    })
    .join('');

  return `
    <div class="chart-wrap">
      <svg class="chart-svg" direction="ltr" viewBox="0 0 ${width} ${height}" role="img" aria-label="Weekly bar chart">
        <line x1="${padLeft}" y1="${padTop + plotH}" x2="${width - padRight}" y2="${padTop + plotH}" stroke="var(--border)" />
        ${bars}
      </svg>
    </div>
  `;
}
