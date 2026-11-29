import './container.css';

/**
 * Creates a DOM element from an HTML fragment string, optionally returning
 * the first child element directly instead of wrapping it in a `.ctr` container.
 * @param {string} fragment - Raw HTML fragment string to parse
 * @param {boolean} [self=false] - When true, returns the first parsed element directly if present
 * @returns {Element} The target element when `self` is true and matched, or a `<div class="ctr">` wrapper
 */
export const createWrappedElement = (fragment, self = false) => {
  const safeFragment = typeof fragment === 'string' ? fragment.trim() : '';

  if (self) {
    const template = document.createElement('template');
    template.innerHTML = safeFragment;
    const target = template.content.firstElementChild;

    if (target) {
      return target;
    }
  }

  const container = document.createElement('div');
  container.classList.add('ctr');
  container.innerHTML = safeFragment;
  return container;
};
