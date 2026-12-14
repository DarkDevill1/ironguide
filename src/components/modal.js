/**
 * Accessible stacked bottom-sheet / modal dialog manager with:
 * - Idempotent close()
 * - Focus trap (Tab / Shift+Tab) + fallback sheet focus
 * - Background app & lower-modal inertness
 * - Proper role="dialog" + aria-modal + aria-labelledby
 */

import { icon } from './icons.js';
import { escapeHtml } from './toast.js';

const modalStack = [];
let modalSeq = 0;

function setElementInert(el, isInert) {
  if (!el) return;
  if ('inert' in el) el.inert = isInert;
  if (isInert) el.setAttribute('aria-hidden', 'true');
  else el.removeAttribute('aria-hidden');
}

function syncBackgroundInert() {
  const app = document.getElementById('app');
  const hasModal = modalStack.length > 0;
  setElementInert(app, hasModal);

  // Also make stacked lower modals inert so screen readers stay inside the topmost dialog
  modalStack.forEach((m, idx) => {
    setElementInert(m.backdrop, idx < modalStack.length - 1);
  });
}

function getFocusableElements(container) {
  return [
    ...container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ),
  ].filter((el) => {
    if (el.closest('[inert]')) return false;
    const style = window.getComputedStyle(el);
    if (style.visibility === 'hidden' || style.display === 'none') return false;
    return el.offsetParent !== null || el.getClientRects().length > 0;
  });
}

export function openModal({ title = '', bodyHtml = '', footerHtml = '', onMount = null, onClose = null, dismissible = true } = {}) {
  const root = document.getElementById('modal-root');
  if (!root) return { close: () => {} };

  const previousFocus = document.activeElement;
  const titleId = `modal-title-${++modalSeq}`;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';

  backdrop.innerHTML = `
    <div class="modal-sheet" role="dialog" aria-modal="true" aria-labelledby="${titleId}" tabindex="-1">
      <div class="modal-header">
        <h2 class="modal-title" id="${titleId}">${escapeHtml(title)}</h2>
        ${dismissible ? `<button type="button" class="icon-btn" data-modal-close aria-label="Close dialog">${icon('x', { size: 20 })}</button>` : ''}
      </div>
      <div class="modal-body">${bodyHtml}</div>
      ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
    </div>
  `;

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    const idx = modalStack.findIndex((m) => m.backdrop === backdrop);
    if (idx !== -1) modalStack.splice(idx, 1);
    backdrop.remove();
    if (modalStack.length === 0) {
      document.body.style.overflow = '';
    }
    syncBackgroundInert();
    // Restore previousFocus BEFORE onClose so callbacks that open another view/modal keep their own focus
    if (previousFocus && typeof previousFocus.focus === 'function' && document.contains(previousFocus)) {
      previousFocus.focus();
    }
    if (typeof onClose === 'function') onClose();
  };

  if (dismissible) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
    backdrop.querySelector('[data-modal-close]')?.addEventListener('click', close);
  }

  const sheet = backdrop.querySelector('.modal-sheet');
  modalStack.push({ backdrop, sheet, close, dismissible });
  document.body.style.overflow = 'hidden';
  syncBackgroundInert();
  root.appendChild(backdrop);

  const bodyEl = backdrop.querySelector('.modal-body');
  const footerEl = backdrop.querySelector('.modal-footer');

  if (typeof onMount === 'function') {
    onMount({ backdrop, sheet, bodyEl, footerEl, close });
  }

  // Only set initial focus if onMount didn't already focus something inside the dialog
  setTimeout(() => {
    if (closed || !document.contains(sheet)) return;
    if (sheet.contains(document.activeElement)) return;
    const focusables = getFocusableElements(sheet);
    const preferred = focusables.find((el) => !el.hasAttribute('data-modal-close')) || focusables[0] || sheet;
    preferred.focus();
  }, 30);

  return { close, backdrop, sheet, bodyEl, footerEl };
}

export function confirmDialog({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = false }) {
  return new Promise((resolve) => {
    let resolved = false;
    const finish = (val) => {
      if (resolved) return;
      resolved = true;
      resolve(val);
    };
    const modal = openModal({
      title,
      bodyHtml: `<p style="margin:0;color:var(--text-secondary)">${escapeHtml(message)}</p>`,
      footerHtml: `
        <button type="button" class="btn btn-secondary grow" data-cancel>${escapeHtml(cancelLabel)}</button>
        <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'} grow" data-confirm>${escapeHtml(confirmLabel)}</button>
      `,
      onMount({ footerEl, close }) {
        footerEl.querySelector('[data-cancel]')?.addEventListener('click', () => {
          finish(false);
          close();
        });
        footerEl.querySelector('[data-confirm]')?.addEventListener('click', () => {
          finish(true);
          close();
        });
      },
      onClose() {
        finish(false);
      },
    });
    return modal;
  });
}

document.addEventListener('keydown', (e) => {
  if (modalStack.length === 0) return;
  const top = modalStack[modalStack.length - 1];

  if (e.key === 'Escape') {
    if (top.dismissible) {
      e.preventDefault();
      top.close();
    }
    return;
  }

  if (e.key === 'Tab') {
    const focusables = getFocusableElements(top.sheet);
    if (focusables.length === 0) {
      e.preventDefault();
      top.sheet.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first || !top.sheet.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !top.sheet.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  }
});
