/**
 * Interactive Plate Calculator & Warm-up Set Generator Modals.
 */

import { store } from '../state/store.js';
import {
  STANDARD_PLATES,
  PLATE_COLORS,
  BAR_PRESETS,
  calculatePlates,
  generateWarmupSets,
  calculateRepMaxTable,
} from '../services/calculators.js';
import { weightLabel, formatNumber, displayToKg } from '../services/units.js';
import { openModal } from './modal.js';
import { escapeHtml, showToast } from './toast.js';

export function openPlateCalculatorModal({ initialWeightDisplay = null } = {}) {
  const unit = store.settings.unit || 'kg';
  const unitLbl = weightLabel(unit);
  const presets = BAR_PRESETS[unit] || BAR_PRESETS.kg;
  const allPlates = STANDARD_PLATES[unit] || STANDARD_PLATES.kg;

  let target = initialWeightDisplay || (unit === 'lb' ? 135 : 60);
  let barWeight = presets[0].weight;
  const enabledPlates = new Set(allPlates);

  const renderDiagram = (res) => {
    const maxPlate = Math.max(...allPlates);
    const platesVisual = (plates, reverse = false) => {
      const capped = plates.slice(0, 12);
      const overflow = Math.max(0, plates.length - 12);
      const arr = reverse ? [...capped].reverse() : capped;
      const html = arr
        .map((p) => {
          const h = Math.round(34 + (p / maxPlate) * 52);
          const color = PLATE_COLORS[p] || '#10b981';
          const textColor = p === 5 || p === 15 || p === 35 || p === 1.25 ? '#0f172a' : '#ffffff';
          return `<div style="width:20px;height:${h}px;background:${color};color:${textColor};border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:900;writing-mode:vertical-rl;border:1px solid rgba(0,0,0,0.28);flex-shrink:0;" title="${p} ${unitLbl}">${p}</div>`;
        })
        .join('');
      const badge = overflow > 0 ? `<span class="badge" style="flex-shrink:0;">+${overflow}</span>` : '';
      return reverse ? badge + html : html + badge;
    };

    const grouped = new Map();
    for (const p of res.perSide) grouped.set(p, (grouped.get(p) || 0) + 1);
    const listBadges = [...grouped.entries()]
      .map(([p, cnt]) => `<span class="badge badge-accent">${cnt} × ${p} ${unitLbl}</span>`)
      .join('');

    return `
      <div class="card stack-sm" style="background:var(--bg-surface-2);">
        <div class="row-between">
          <div>
            <div class="small muted">Achieved Total</div>
            <div style="font-size:1.35rem;font-weight:900;">${formatNumber(res.achievedWeight)} ${unitLbl}</div>
          </div>
          <div style="text-align:end;">
            <div class="small muted">Load Per Side</div>
            <div style="font-size:1.05rem;font-weight:800;color:var(--accent);">${formatNumber(res.sideWeight || 0)} ${unitLbl}</div>
          </div>
        </div>

        <div dir="ltr" style="display:flex;align-items:center;justify-content:safe center;gap:2px;min-height:96px;padding:8px 4px;overflow-x:auto;">
          <div style="width:12px;height:10px;background:#94a3b8;border-radius:3px 0 0 3px;flex-shrink:0;"></div>
          ${platesVisual(res.perSide, true)}
          <div style="width:76px;height:12px;background:#cbd5e1;border-radius:2px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:800;color:#0f172a;">${barWeight}${unitLbl}</div>
          ${platesVisual(res.perSide, false)}
          <div style="width:12px;height:10px;background:#94a3b8;border-radius:0 3px 3px 0;flex-shrink:0;"></div>
        </div>

        <div class="row-wrap" style="justify-content:center;">
          ${listBadges || '<span class="small muted">Empty bar — no plates needed</span>'}
        </div>
        <div class="small muted" style="text-align:center;">${escapeHtml(res.note)}</div>
      </div>
    `;
  };

  openModal({
    title: 'Barbell Plate Calculator',
    bodyHtml: `
      <div class="stack-md">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="field">
            <label class="field-label" for="pc-target">Target Weight (${unitLbl})</label>
            <input id="pc-target" type="number" inputmode="decimal" step="${unit === 'lb' ? 5 : 2.5}" min="0" max="2000" class="input" value="${escapeHtml(target)}" />
          </div>
          <div class="field">
            <label class="field-label" for="pc-bar">Barbell Weight</label>
            <select id="pc-bar" class="select">
              ${presets.map((p) => `<option value="${p.weight}" ${p.weight === barWeight ? 'selected' : ''}>${escapeHtml(p.label)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="row-wrap" style="gap:6px;">
          ${[-10, -5, -2.5, 2.5, 5, 10]
            .map((d) => `<button type="button" class="btn btn-xs btn-secondary mono" data-pc-step="${d}">${d > 0 ? `+${d}` : d}</button>`)
            .join('')}
        </div>

        <div id="pc-result"></div>

        <div class="field">
          <div class="field-label">Available Plates (${unitLbl})</div>
          <div class="row-wrap" id="pc-plates">
            ${allPlates
              .map((p) => `<button type="button" class="chip active" aria-pressed="true" data-pc-plate="${p}">${p} ${unitLbl}</button>`)
              .join('')}
          </div>
        </div>
      </div>
    `,
    onMount({ bodyEl }) {
      const targetInp = bodyEl.querySelector('#pc-target');
      const barSel = bodyEl.querySelector('#pc-bar');
      const resEl = bodyEl.querySelector('#pc-result');

      const update = () => {
        const res = calculatePlates(target, {
          barWeight,
          availablePlates: [...enabledPlates],
        });
        resEl.innerHTML = renderDiagram(res);
      };

      targetInp.addEventListener('input', () => {
        target = Math.min(2000, Math.max(0, Number(targetInp.value) || 0));
        update();
      });

      barSel.addEventListener('change', () => {
        barWeight = Number(barSel.value) || 0;
        update();
      });

      bodyEl.querySelectorAll('[data-pc-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          target = Math.max(0, Number((target + Number(btn.dataset.pcStep)).toFixed(2)));
          targetInp.value = target;
          update();
        });
      });

      bodyEl.querySelectorAll('[data-pc-plate]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const p = Number(chip.dataset.pcPlate);
          if (enabledPlates.has(p)) {
            if (enabledPlates.size > 1) {
              enabledPlates.delete(p);
              chip.classList.remove('active');
              chip.setAttribute('aria-pressed', 'false');
            }
          } else {
            enabledPlates.add(p);
            chip.classList.add('active');
            chip.setAttribute('aria-pressed', 'true');
          }
          update();
        });
      });

      update();
    },
  });
}

export function openWarmupCalculatorModal({
  exerciseName = 'Working Lift',
  initialWeightDisplay = null,
  initialReps = 8,
  isBarbell = true,
  onInsertSets = null,
} = {}) {
  const unit = store.settings.unit || 'kg';
  const unitLbl = weightLabel(unit);
  let targetWeight = initialWeightDisplay || (unit === 'lb' ? 135 : 60);
  let workingReps = initialReps || 8;
  let intensity = 'standard';
  const barWeight = isBarbell ? (unit === 'lb' ? 45 : 20) : 0;

  openModal({
    title: `Warm-up Calculator`,
    bodyHtml: `
      <div class="stack-md">
        <div class="small muted">Smart warm-up ramp for <strong>${escapeHtml(exerciseName)}</strong> — primes your muscles and joints without fatiguing your working sets.</div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="field">
            <label class="field-label" for="wu-weight">Working Weight (${unitLbl})</label>
            <input id="wu-weight" type="number" inputmode="decimal" step="${unit === 'lb' ? 5 : 2.5}" min="0" class="input" value="${escapeHtml(targetWeight)}" />
          </div>
          <div class="field">
            <label class="field-label" for="wu-reps">Working Reps</label>
            <input id="wu-reps" type="number" inputmode="numeric" min="1" max="30" class="input" value="${workingReps}" />
          </div>
        </div>

        <div class="segmented" id="wu-intensity">
          <button type="button" class="segmented-btn" data-wu-int="quick">Quick (2)</button>
          <button type="button" class="segmented-btn active" data-wu-int="standard">Standard (4)</button>
          <button type="button" class="segmented-btn" data-wu-int="heavy">Heavy (5)</button>
        </div>

        <div id="wu-preview" class="stack-sm"></div>
      </div>
    `,
    footerHtml: onInsertSets
      ? `<button type="button" class="btn btn-secondary" data-wu-close>Cancel</button>
         <button type="button" class="btn btn-primary grow" id="wu-insert-btn">Insert Warm-up Sets</button>`
      : `<button type="button" class="btn btn-primary btn-block" data-wu-close>Done</button>`,
    onMount({ bodyEl, footerEl, close }) {
      const weightInp = bodyEl.querySelector('#wu-weight');
      const repsInp = bodyEl.querySelector('#wu-reps');
      const previewEl = bodyEl.querySelector('#wu-preview');
      let currentSets = [];

      const update = () => {
        currentSets = generateWarmupSets(targetWeight, { workingReps, unit, barWeight, intensity });
        if (currentSets.length === 0) {
          previewEl.innerHTML = '<div class="card small muted">Enter a working weight above 0 to calculate warm-up sets.</div>';
          return;
        }
        previewEl.innerHTML = currentSets
          .map(
            (s, i) => `
            <div class="ex-list-item" style="padding:10px 12px;">
              <span class="set-type-btn type-warmup" style="width:28px;height:28px;font-size:0.75rem;">W${i + 1}</span>
              <div class="grow">
                <div style="font-weight:800;">${formatNumber(s.weight)} ${unitLbl} × ${s.reps} reps <span class="badge">${s.percent}%</span></div>
                <div class="small muted">${escapeHtml(s.label)} · Rest ~${s.restSeconds}s</div>
              </div>
            </div>
          `
          )
          .join('');
      };

      weightInp.addEventListener('input', () => {
        targetWeight = Math.max(0, Number(weightInp.value) || 0);
        update();
      });
      repsInp.addEventListener('input', () => {
        workingReps = Math.max(1, parseInt(repsInp.value, 10) || 8);
        update();
      });
      bodyEl.querySelectorAll('[data-wu-int]').forEach((btn) => {
        btn.addEventListener('click', () => {
          intensity = btn.dataset.wuInt;
          bodyEl.querySelectorAll('[data-wu-int]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          update();
        });
      });

      footerEl.querySelector('[data-wu-close]')?.addEventListener('click', close);
      footerEl.querySelector('#wu-insert-btn')?.addEventListener('click', () => {
        if (currentSets.length === 0) {
          showToast('Enter a valid working weight first.', { type: 'error' });
          return;
        }
        const kgSets = currentSets.map((s) => ({
          weightKg: displayToKg(s.weight, unit),
          reps: s.reps,
        }));
        onInsertSets(kgSets);
        close();
      });

      update();
    },
  });
}

export function openOneRepMaxModal({ initialWeightDisplay = null, initialReps = 5 } = {}) {
  const unit = store.settings.unit || 'kg';
  const unitLbl = weightLabel(unit);
  let weight = initialWeightDisplay || (unit === 'lb' ? 185 : 80);
  let reps = initialReps || 5;

  openModal({
    title: '1RM & Percentage Calculator',
    bodyHtml: `
      <div class="stack-md">
        <div class="small muted">Estimate your 1-rep max safely without ever attempting a risky max lift. Tap any row to load it in the Plate Calculator.</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="field">
            <label class="field-label" for="rm-weight">Weight Lifted (${unitLbl})</label>
            <input id="rm-weight" type="number" inputmode="decimal" step="any" min="0" class="input" value="${escapeHtml(weight)}" />
          </div>
          <div class="field">
            <label class="field-label" for="rm-reps">Reps Completed (1–20)</label>
            <input id="rm-reps" type="number" inputmode="numeric" min="1" max="20" class="input" value="${reps}" />
          </div>
        </div>
        <div id="rm-output" class="stack-sm"></div>
      </div>
    `,
    onMount({ bodyEl, close }) {
      const wInp = bodyEl.querySelector('#rm-weight');
      const rInp = bodyEl.querySelector('#rm-reps');
      const outEl = bodyEl.querySelector('#rm-output');

      const update = () => {
        const res = calculateRepMaxTable(weight, reps, unit);
        if (!res) {
          outEl.innerHTML = '<div class="card small muted">Enter a weight above 0.</div>';
          return;
        }
        outEl.innerHTML = `
          <div class="card card-accent" style="text-align:center;">
            <div class="small muted">Estimated 1-Rep Max</div>
            <div style="font-size:1.7rem;font-weight:900;color:var(--accent);">${formatNumber(res.est1RM)} ${unitLbl}</div>
          </div>
          <div class="stack-sm">
            ${res.zones
              .map(
                (z) => `
                <button type="button" class="ex-list-item" style="padding:10px 12px;" data-rm-plate="${z.weight}">
                  <span class="badge badge-accent" style="min-width:46px;justify-content:center;">${z.pct}%</span>
                  <div class="grow">
                    <div style="font-weight:800;">${formatNumber(z.weight)} ${unitLbl} <span class="small muted">× ${z.estReps} reps</span></div>
                    <div class="small muted">${escapeHtml(z.zone)}</div>
                  </div>
                  <span class="badge">Plates</span>
                </button>
              `
              )
              .join('')}
          </div>
        `;
        outEl.querySelectorAll('[data-rm-plate]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const w = Number(btn.dataset.rmPlate);
            close();
            openPlateCalculatorModal({ initialWeightDisplay: w });
          });
        });
      };

      wInp.addEventListener('input', () => {
        weight = Math.max(0, Number(wInp.value) || 0);
        update();
      });
      rInp.addEventListener('input', () => {
        reps = Math.max(1, Math.min(20, parseInt(rInp.value, 10) || 1));
        update();
      });
      update();
    },
  });
}
