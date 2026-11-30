import baseCss from './container.css?inline';

/**
 * Creates a shadow DOM host element with base container styles and component styles.
 * @param {string} html - HTML content to render inside the shadow root
 * @returns {HTMLDivElement} Host element containing the shadow root
 */
export const createWrappedElement = (html) => {
  const host = document.createElement('div');
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = `<style>${baseCss}</style>${html}`;
  return host;
};
