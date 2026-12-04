import { INTENSITY } from './lists.js';

/** Lista de cada modo si el jugador no elige otra en el reproductor. Arcade y 2 jugadores comparten la suya. */
const BY_MODE = {
  tutorial: 'calma', zen: 'calma', puzzles: 'calma', drift: 'calma', seasons: 'calma',
  journey: 'flujo', marathon: 'flujo', daily: 'flujo', purist: 'flujo', tide: 'flujo', sway: 'flujo',
  sprint: 'energia', ultra: 'energia', dig: 'energia', shadow: 'energia', powers: 'energia',
  master: 'intensa', chaos: 'intensa',
  versus: 'arcade',
  fortuna: 'fortuna',
  mosaico: 'mosaico',
};

export const defaultListFor = (mode) => (mode && mode.arcade ? 'arcade' : BY_MODE[mode && mode.id] || 'flujo');

/** Nivel a partir del cual la siguiente canción sube de intensidad (calma → flujo → energía → intensa). */
const STEPS = [1, 6, 11, 16];

/** Lista que toca ahora: la elegida, subida de intensidad con el nivel si es una lista de partida. */
export function listForLevel(list, level = 1) {
  const base = INTENSITY.indexOf(list);
  if (base < 0) return list;
  const byLevel = STEPS.filter((l) => level >= l).length - 1;
  return INTENSITY[Math.max(base, byLevel)];
}
