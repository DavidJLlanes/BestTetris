import { load, save, onReplace } from '../../storage/store.js';

/**
 * Lo que Fortuna guarda en el navegador (clave 'fortuna'): la partida en curso (run) y lo que
 * queda entre partidas (meta: mejores marcas, victorias, riesgo abierto). Se sincroniza con la cuenta.
 */
const EMPTY_META = () => ({ runs: 0, wins: 0, bestSala: 0, bestPlay: 0, maxRisk: 1, winsByRisk: {}, winsByBolsa: {}, coinsTotal: 0, fast: false });
let data = null;

export function getFortuna() {
  if (!data) {
    const d = load('fortuna', null) || {};
    data = { run: d.run || null, meta: { ...EMPTY_META(), ...(d.meta || {}) } };
  }
  return data;
}

export const getRun = () => getFortuna().run;
export const getMeta = () => getFortuna().meta;

export function saveFortuna() {
  const d = getFortuna();
  if (d.run) d.run.saved = Date.now(); // para saber cuál es la última al juntar dos dispositivos
  save('fortuna', d);
}

export function setRun(run) { getFortuna().run = run; saveFortuna(); }

onReplace(() => { data = null; }); // al traer el progreso de la cuenta
