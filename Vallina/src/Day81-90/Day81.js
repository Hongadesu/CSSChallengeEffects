import Mustache from 'mustache';

import template from './Day81.html?raw';
import { createWrappedElement } from '../container.js';

/**
 * Day 81 Component
 * @returns {HTMLDivElement} Component host element
 */
export const createDay81 = () => {
  return createWrappedElement(Mustache.render(template, {}));
};
