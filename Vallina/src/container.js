import baseCss from './container.css?inline';

/**
 * Creates a shadow DOM host element with base container styles and component styles.
 * @param {string} html - HTML content to render inside the shadow root
 * @param {string} [css=''] - Component CSS to inject into the shadow root
 * @returns {HTMLDivElement} Host element containing the shadow root
 */
export const createWrappedElement = (html, css = '') => {
  const host = document.createElement('div');
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = `<style>${baseCss}\n${css}</style>${html}`;
  return host;
};
