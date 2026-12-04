import { load, save, onReplace } from '../../storage/store.js';
import { cleanRun } from './clean/cleanRun.js';
import { cleanMeta } from './clean/cleanMeta.js';

/**
 * Lo que Fortuna guarda en el navegador (clave 'fortuna'): la partida en curso (run) y lo que
 * queda entre partidas (meta: mejores marcas, victorias, riesgo abierto). Se sincroniza con la cuenta.
 */
const EMPTY_META = () => ({ runs: 0, wins: 0, bestSala: 0, bestPlay: 0, maxRisk: 1, winsByRisk: {}, winsByBolsa: {}, coinsTotal: 0, fast: false, tutorialDone: false, used: [], beaten: [], challenges: [] });
let data = null;
let sandbox = null; // partida de práctica (tutorial): no se guarda ni toca la partida de verdad

export function getFortuna() {
  if (!data) {
    const d = load('fortuna', null) || {}; // puede venir de una copia importada o de la cuenta: se limpia
    data = { run: cleanRun(d.run), meta: cleanMeta({ ...EMPTY_META(), ...(d.meta || {}) }) };
  }
  return data;
}

export const getRun = () => sandbox || getFortuna().run;
export const getMeta = () => getFortuna().meta;

export function saveFortuna() {
  const d = getFortuna();
  if (d.run) d.run.saved = Date.now(); // para saber cuál es la última al juntar dos dispositivos
  save('fortuna', d);
}

export function setRun(run) { getFortuna().run = run; saveFortuna(); }

/** Juega una partida de práctica sin tocar la guardada (null la quita). */
export function setSandbox(run) { sandbox = run; }
export const inSandbox = () => !!sandbox;

onReplace(() => { data = null; }); // al traer el progreso de la cuenta
