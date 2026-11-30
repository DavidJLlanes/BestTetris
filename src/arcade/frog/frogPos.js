import { hopGoal } from './hopGoal.js';

/** Dónde se dibuja la rana: de pie, en el arco de un salto o cayendo. También dice cuánto lleva del salto. */
export function frogPos(g, f) {
  const h = f.hop;
  if (!h) return { x: f.x, y: f.y, k: 1 };
  const goal = hopGoal(g, h.target), k = Math.min(1, h.t / h.dur);
  if (h.target.kind === 'fall') return { x: h.fx + (goal.x - h.fx) * Math.min(1, k * 3), y: h.fy + (goal.y - h.fy) * k * k, k };
  const lift = 0.7 + Math.max(0, h.fy - goal.y) * 0.25;
  return { x: h.fx + (goal.x - h.fx) * k, y: h.fy + (goal.y - h.fy) * k - 4 * k * (1 - k) * lift, k };
}
