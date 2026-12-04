import { mechanicsAt, introAt } from '../config/mechanics.js';

const FEATURES = ['gems', 'ice', 'locks', 'bombs']; // obstáculos que pueden ser el objetivo de un nivel

/**
 * Tipo de nivel según su sitio en el barrio. Ciclo de 5: líneas, puntos o color, un obstáculo,
 * combo o dobles, y un respiro (gemas fáciles). El nivel que estrena un obstáculo trata de él y el
 * jefe pide un obstáculo y además líneas. Devuelve { type, intro, have }.
 */
export function levelPlan(b, i, boss) {
  const have = mechanicsAt(b, i), intro = introAt(b, i), slot = i % 5, lap = Math.floor(i / 5);
  const feats = FEATURES.filter((k) => have.includes(k));
  const pick = feats.length ? feats[(lap + b) % feats.length] : 'lines';
  if (intro && FEATURES.includes(intro)) return { type: intro, intro, have };
  if (intro === 'color') return { type: 'color', intro, have };
  if (intro === 'ice2') return { type: 'ice', intro, have };
  if (boss) return { type: pick, boss: true, intro, have };
  if (slot === 1) return { type: have.includes('color') && lap % 2 ? 'color' : 'score', intro, have };
  if (slot === 2 && feats.length) return { type: pick, intro, have };
  if (slot === 3) return { type: lap % 2 ? 'multi' : 'combo', intro, have };
  if (slot === 4 && have.includes('gems')) return { type: 'gems', easy: true, intro, have };
  return { type: 'lines', intro, have };
}
