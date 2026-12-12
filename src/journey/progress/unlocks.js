import { MAIN, getLevel } from '../catalog.js';
import { TRAMOS } from '../tramos.js';
import { starsOf, totalStars } from './stars.js';

/** Elementos del tablero que usa una constelación (los mismos nombres que `element` de los tramos). */
function elementsOf(level) {
  const s = level.spec, b = s.board || {};
  return ['astros', 'dust', 'ice', 'holes'].filter((k) => b[k]).concat(s.shooting ? ['shooting'] : [], s.comets ? ['comets'] : [], s.holePull ? ['holes'] : []);
}

/**
 * Constelación del camino que hay que superar antes de una lluvia de estrellas: la que presenta el
 * elemento más nuevo que trae (las fugaces llegan en Otoño, los cometas en la Cruz del Sur, los
 * agujeros en el Abismo). Así una lluvia nunca enseña algo que el jugador aún no conoce.
 */
export function eventGate(level) {
  const tramo = Math.max(0, ...elementsOf(level).map((k) => TRAMOS.findIndex((t) => t.element === k)));
  return tramo > 0 ? MAIN[tramo * 6] : MAIN[5]; // sin elementos nuevos: basta con vencer al Dragón
}

/** Por qué está cerrada una constelación (null si está abierta). */
export function lockReason(level, p) {
  if (level.kind === 'hidden') {
    const from = getLevel(level.branchFrom);
    return starsOf(p, from.id) >= 3 ? null : `Consigue 3 estrellas en ${from.sky.name} para abrir este desvío`;
  }
  if (level.kind === 'event') {
    if (starsOf(p, MAIN[5].id) < 1) return 'Vence al Dragón para ver las lluvias de estrellas';
    const gate = eventGate(level);
    return starsOf(p, gate.id) > 0 ? null : `Esta lluvia trae lo que aprenderás en ${gate.sky.name}: supérala antes`;
  }
  const i = MAIN.indexOf(level);
  if (i === 0) return null;
  const prev = MAIN[i - 1];
  if (starsOf(p, prev.id) < 1) return `Supera antes ${prev.sky.name}`;
  if (level.pos === 0) {
    const need = TRAMOS[level.tramo].gate, have = totalStars(p);
    if (have < need) return `Necesitas ${need} estrellas para cruzar a ${TRAMOS[level.tramo].name} (tienes ${have})`;
  }
  return null;
}

export const isOpen = (level, p) => lockReason(level, p) === null;

/** El planeta tienda de un tramo se abre al vencer a su jefe. */
export const shopOpen = (tramo, p) => starsOf(p, MAIN[tramo * 6 + 5].id) > 0;

/** La siguiente constelación del camino por jugar (la primera abierta sin estrellas), o la última. */
export function frontier(p) {
  return MAIN.find((l) => isOpen(l, p) && starsOf(p, l.id) === 0) || [...MAIN].reverse().find((l) => isOpen(l, p)) || MAIN[0];
}
