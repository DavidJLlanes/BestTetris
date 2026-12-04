import { LEVELS_PER_BARRIO } from '../config/barrios.js';

/**
 * Dificultad de un nivel, de 0 (el primero) a algo más de 1 (el último jefe). Diente de sierra:
 * cada barrio empieza algo más fácil de lo que acabó el anterior y sube; cada 5.º nivel es un
 * respiro y el 25.º, el jefe del barrio, aprieta más.
 */
export function levelDifficulty(n) {
  const b = Math.floor((n - 1) / LEVELS_PER_BARRIO), i = (n - 1) % LEVELS_PER_BARRIO;
  const boss = i === LEVELS_PER_BARRIO - 1, rest = !boss && i % 5 === 4;
  return Math.max(0, b * 0.075 + (i / (LEVELS_PER_BARRIO - 1)) * 0.14 + (boss ? 0.06 : 0) - (rest ? 0.05 : 0));
}
