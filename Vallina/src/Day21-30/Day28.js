import Mustache from 'mustache';

import template from './Day28.html?raw';
import { createWrappedElement } from '../container.js';

/**
 * Day 28 Component
 * @returns {HTMLDivElement} Component host element
 */
export const createDay28 = () => {
  return createWrappedElement(Mustache.render(template, {}));
};
