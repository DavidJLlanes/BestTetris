import { SELLOS } from '../config/sellos.js';
import { applyEffect } from './applyEffect.js';

const snap = (acc) => ({ pts: acc.pts, mult: Math.round(acc.mult * 100) / 100 });

/**
 * Pasos de los sellos de la jugada: el dorado da monedas, el azul crea una runa y el violeta sube
 * la jugada (el rojo dobla la mejora en modSteps). Lo que no es de puntos se devuelve en acc
 * (acc.runas, acc.levelUps) y lo aplica la ronda.
 */
export function sealSteps(play, acc) {
  const steps = [];
  for (const m of play.modCards) {
    if (!m.seal || m.seal === 'rojo') continue;
    const name = SELLOS[m.seal].name;
    let label;
    if (m.seal === 'dorado') label = applyEffect(acc, { coins: 2 });
    else if (m.seal === 'azul') { acc.runas++; label = '+1 runa'; }
    else { acc.levelUps.push(play.kind); label = 'la jugada sube de nivel'; }
    steps.push({ kind: 'seal', seal: m.seal, label: `${name}: ${label}`, ...snap(acc) });
  }
  return steps;
}
