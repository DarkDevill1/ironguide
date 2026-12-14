/**
 * Non-blocking toast notification manager with optional Undo action.
 */

let toastCounter = 0;

export function showToast(message, { type = 'info', duration = 3000, actionLabel = null, onAction = null } = {}) {
  const root = document.getElementById('toast-root');
  if (!root) return;

  const id = `toast-${++toastCounter}`;
  const el = document.createElement('div');
  el.id = id;
  el.className = `toast toast-${type}`;
  el.innerHTML = `
    <span class="grow">${escapeHtml(message)}</span>
    ${actionLabel ? `<button type="button" class="btn btn-xs btn-soft" data-toast-action>${escapeHtml(actionLabel)}</button>` : ''}
  `;

  let timer = null;
  const dismiss = () => {
    if (timer) clearTimeout(timer);
    el.remove();
  };

  if (actionLabel && typeof onAction === 'function') {
    el.querySelector('[data-toast-action]')?.addEventListener('click', () => {
      onAction();
      dismiss();
    });
  }

  root.appendChild(el);
  if (duration > 0) {
    timer = setTimeout(dismiss, duration);
  }
  return dismiss;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
