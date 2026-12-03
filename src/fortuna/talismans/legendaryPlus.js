import roundRunas from '../runas/roundRunas.js';
import { runPick } from '../run/runRandom.js';
import { RUNA_SLOTS } from '../runas/index.js';

/** Legendarios de la segunda hornada. */
export default [
  { id: 'gemelo', name: 'Gemelo', desc: 'Copia el efecto de tu primer talismán (el de la izquierda)', icon: 'twins', color: '#ffd34f', copy: 'first', apply: () => null, unlock: 'f-skip3' },
  { id: 'eternidad', name: 'Eternidad', desc: '×0,1 mult más por cada 10 líneas limpiadas en la partida', icon: 'constellation', color: '#6c5cff', apply: (c) => (c.linesTotal >= 10 ? { x: 1 + Math.floor(c.linesTotal / 10) * 0.1 } : null), unlock: 'f-sala5' },
  {
    id: 'oraculo', name: 'Oráculo', desc: 'Al empezar cada ronda te da una runa de ronda (si te cabe)', icon: 'eye', color: '#9fe8ff', unlock: 'f-runas6',
    onRoundStart: (t, run) => { if (!run) return; run.runas = run.runas || []; if (run.runas.length < (run.runaSlots || RUNA_SLOTS)) run.runas.push(runPick(run, roundRunas).id); },
    apply: () => null, passive: true,
  },
  { id: 'tesorero', name: 'Tesorero', desc: 'Pasivo: 1 moneda de interés por cada 3 que guardes (no 5)', icon: 'miser', color: '#ffb13d', passive: true, apply: () => null, unlock: 'f-rich' },
].map((t) => ({ ...t, rarity: 3 }));
