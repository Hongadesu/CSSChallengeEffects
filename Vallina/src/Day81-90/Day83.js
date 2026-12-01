import Mustache from 'mustache';

import template from './Day83.html?raw';
import { createWrappedElement } from '../container.js';

/**
 * Component Input
 * @typedef {Object} CreateDay83Args
 * @property {number} [numberOfRings=30] - number of rings
 * @property {number} [numberOfStripes=24] - number of stripes
 * @property {number} [animationDuration=4] - animation duration
 */

/**
 * Day 83 Component
 * @param {CreateDay83Args} [args] - Component Input
 * @returns {HTMLDivElement} Component host element
 */
export const createDay83 = (args) => {
  const {
    numberOfRings = 30,
    numberOfStripes = 24,
    animationDuration = 4,
  } = args ?? {};

  const warp = document.createElement('div');
  warp.classList.add('warp');

  // 建立 Ring
  for (let i = 0; i < numberOfRings; i++) {
    const ring = document.createElement('div');

    ring.classList.add('ring', `ring-${i + 1}`);

    // 計算動畫延遲
    // 利用負值讓一開始的畫面有不同的線段進度
    const timeOffset = -(i * (animationDuration / numberOfRings));

    ring.style.animationDelay = `${timeOffset}s`;

    // 建立 Stripe
    /**
     * ex: stripe = 8
     *
     *   \ | /
     *  --   --
     *   / | \
     */
    for (let j = 0; j < numberOfStripes; j++) {
      const stripe = document.createElement('div');

      stripe.classList.add('stripe', `stripe-${j + 1}`);

      // 隨機角度
      const degree = (360 / numberOfStripes) * j - Math.random() * 10;

      // 隨機長度與位置
      const offset = 100 - Math.random() * 40;

      // 設定 Transform
      stripe.style.transform = `
        rotate(${degree}deg)
        translate3d(0, ${offset}px, 0)
        scaleY(${offset / 100})
      `;

      ring.appendChild(stripe);
    }

    warp.appendChild(ring);
  }

  return createWrappedElement(
    Mustache.render(template, { warp: warp.outerHTML }),
  );
};
