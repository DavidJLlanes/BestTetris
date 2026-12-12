import { LEVELS_PER_BARRIO } from '../config/barrios.js';
import { introAt } from '../config/mechanics.js';

const introLevel = (b, i) => !!introAt(b, i);

/**
 * Probabilidad de ganar a la primera que se busca en cada nivel (medida con el bot de objetivos, que
 * juega peor que una persona con calma). Baja poco a poco: del 97 % del nivel 1 al 62 % del último
 * jefe, en diente de sierra por barrio; los respiros (cada 5.º nivel) son más fáciles y los jefes,
 * más duros.
 */
export function targetRate(n) {
  const b = Math.floor((n - 1) / LEVELS_PER_BARRIO), i = (n - 1) % LEVELS_PER_BARRIO;
  const boss = i === LEVELS_PER_BARRIO - 1, rest = !boss && i % 5 === 4;
  const r = 0.97 - b * 0.026 - (i / (LEVELS_PER_BARRIO - 1)) * 0.06 - (boss ? 0.06 : 0) + (rest ? 0.04 : 0);
  return Math.max(0.55, Math.min(0.97, r));
}

/**
 * Parte de partidas en que el bot puede atascarse (sin sitio o con una bomba) aun con piezas de
 * sobra: del 10 % al principio al 35 % al final. Si un nivel se atasca más, el simulador le da ayuda.
 */
export function stuckRate(n) {
  const i = (n - 1) % LEVELS_PER_BARRIO, boss = i === LEVELS_PER_BARRIO - 1;
  return 0.1 + ((n - 1) / 299) * 0.25 + (boss ? 0.05 : 0);
}

/**
 * Piezas que debería durar un nivel (mediana del bot cuando gana): de 16 al principio a 38 al
 * final, los jefes un 25 % más y los respiros un 20 % menos. Así ningún nivel se hace eterno.
 */
export function levelLength(n) {
  const i = (n - 1) % LEVELS_PER_BARRIO, boss = i === LEVELS_PER_BARRIO - 1, rest = !boss && i % 5 === 4;
  return (16 + ((n - 1) / 299) * 22) * (boss ? 1.25 : rest ? 0.8 : 1);
}

/**
 * Probabilidad mínima de ganar para un jugador que se equivoca a veces (el bot «humano» de
 * tools/audit/mosaicoFloor.mjs): del 80 % al principio al 50 % al final. El nivel que estrena un
 * obstáculo pide un 10 % más, para aprenderlo sin atascarse.
 */
export function floorRate(n) {
  const i = (n - 1) % LEVELS_PER_BARRIO, b = Math.floor((n - 1) / LEVELS_PER_BARRIO);
  return Math.min(0.9, Math.max(0.5, targetRate(n) - 0.17) + (introLevel(b, i) ? 0.1 : 0));
}
