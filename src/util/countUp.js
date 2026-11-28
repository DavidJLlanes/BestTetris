import { formatNumber } from './formatNumber.js';

/** Cuenta un número desde 0 hasta `to` en `ms`, con frenada al final (solo cambia el texto). */
export function countUp(el, to, ms = 900) {
  const start = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - start) / ms), k = 1 - (1 - p) ** 3;
    el.textContent = formatNumber(Math.round(to * k));
    if (p < 1) requestAnimationFrame(step);
  };
  el.textContent = formatNumber(0);
  requestAnimationFrame(step);
}
