import Mustache from 'mustache';

import template from './Day26.html?raw';
import css from './Day26.css?inline';
import { createWrappedElement } from '../container.js';

/**
 * Card Item data structure
 * @typedef {Object} CardItem
 * @property {string} title - card title
 * @property {string} description - card description
 */

/**
 * Component Input
 * @typedef {Object} CreateDay26Args
 * @property {CardItem[]} [cards=[]] - Cards
 */

/**
 * Day 26 Component
 * @param {CreateDay26Args} [args] - Component Input
 * @returns {HTMLDivElement} Component host element
 */
export const createDay26 = (args) => {
  const { cards = [] } = args ?? {};

  const cardsFragment = createCards(cards);

  return createWrappedElement(
    Mustache.render(template, {
      cardsFragment,
    }),
    css,
  );
};

/**
 * Converts an array of card data into an HTML fragment string.
 * @param {CardItem[]} cards - Array of card data items
 * @returns {string} Concatenated HTML string of cards
 */
function createCards(cards) {
  return cards
    .map((card, i) => {
      const state = i === 0 ? 'active' : 'inactive';
      return `
            <div class="card ${state}">
              <div class="index-bg"></div>
              <div class="index">${i + 1}</div>
              <div class="title">${card.title}</div>
              <p class="description">
                ${card.description}
              </p>
              <div class="card-btn">OK</div>
            </div>
          `;
    })
    .join('\n');
}

/**
 * Attaches click event listeners to toggle card states.
 * @param {HTMLElement} root - Host element containing the component shadow root
 * @returns {HTMLElement} The passed-in root element
 */
export function onMounted(root) {
  const scope = root.shadowRoot ?? root;
  const cardBtns = scope.querySelectorAll('.card-btn');
  const cards = scope.querySelectorAll('.card');
  const len = cardBtns.length;
  for (let i = 0; i < len; i++) {
    cardBtns[i].onclick = () => {
      cards[i].classList.toggle('inactive');
      const next = (i + 1) % len;
      cards[next].classList.toggle('inactive');
    };
  }
  return root;
}
