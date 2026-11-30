import Mustache from 'mustache';

import template from './Day82.html?raw';
import { createWrappedElement } from '../container.js';

/**
 * Day 82 Component
 * @returns {HTMLDivElement} Component host element
 */
export const createDay82 = () => {
  return createWrappedElement(Mustache.render(template, {}));
};
