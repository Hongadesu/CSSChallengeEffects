import Mustache from 'mustache';

import template from './Day28.html?raw';
import css from './Day28.css?inline';
import { createWrappedElement } from '../container.js';

/**
 * Day 28 Component
 * @returns {HTMLDivElement} Component host element
 */
export const createDay28 = () => {
  return createWrappedElement(Mustache.render(template, {}), css);
};
