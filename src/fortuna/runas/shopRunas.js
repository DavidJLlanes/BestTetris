import { usedSlots } from '../ediciones/usedSlots.js';
import { improveRandom } from './improveRandom.js';
import { runRandom, runPick } from '../run/runRandom.js';
import { ALL_PLAYS } from '../config/plays.js';
import { MIN_DECK } from '../config/balance.js';
import { talismanById } from '../talismans/index.js';

/** La pieza que más se repite en la bolsa. */
function mostCommon(run) {
  const n = {};
  run.deck.forEach((c) => { n[c.t] = (n[c.t] || 0) + 1; });
  return Object.entries(n).sort((a, b) => b[1] - a[1])[0][0];
}

/** Runas que se usan entre rondas (sala o tienda): use(run) devuelve true si se ha podido. */
export default [
  { id: 'alquimia', name: 'Alquimia', desc: '3 piezas al azar de tu bolsa pasan a ser de oro', icon: 'midas', color: '#ffd34f', use: (run) => improveRandom(run, 'oro', 3) > 0 },
  { id: 'vidrio', name: 'Vidrio', desc: '2 piezas al azar pasan a ser de cristal', icon: 'glass', color: '#bff3ff', use: (run) => improveRandom(run, 'cristal', 2) > 0 },
  { id: 'chispa', name: 'Chispa', desc: '2 piezas al azar pasan a ser de neón', icon: 'bolt', color: '#ff5fdc', use: (run) => improveRandom(run, 'neon', 2) > 0 },
  { id: 'pulido', name: 'Pulido', desc: '3 piezas al azar pasan a tener brillo', icon: 'gem', color: '#9fe8ff', use: (run) => improveRandom(run, 'brillo', 3) > 0 },
  { id: 'tesoro', name: 'Tesoro', desc: 'Dobla tus monedas (hasta +20)', icon: 'coin', color: '#ffb13d', use: (run) => { run.coins += Math.min(20, Math.max(0, run.coins)); return true; } },
  { id: 'ascenso', name: 'Ascenso', desc: 'Sube un nivel dos jugadas al azar', icon: 'ladder', color: '#a98bff',
    use: (run) => { const a = runPick(run, ALL_PLAYS); let b = runPick(run, ALL_PLAYS); if (b === a) b = ALL_PLAYS[(ALL_PLAYS.indexOf(a) + 1) % ALL_PLAYS.length]; run.levels[a]++; run.levels[b]++; return true; } },
  { id: 'poda', name: 'Poda', desc: 'Quita de tu bolsa 3 piezas de la que más tengas', icon: 'hammer', color: '#5cff9d',
    use: (run) => {
      if (run.deck.length - 3 < MIN_DECK) return false;
      const t = mostCommon(run);
      for (let i = 0; i < 3; i++) { const k = run.deck.findIndex((c) => c.t === t && !c.mod); run.deck.splice(k >= 0 ? k : run.deck.findIndex((c) => c.t === t), 1); }
      return true;
    } },
  { id: 'clon', name: 'Clon', desc: 'Copia uno de tus talismanes al azar (necesita hueco)', icon: 'twins', color: '#5c8bff',
    use: (run) => {
      if (!run.talismans.length || usedSlots(run) >= run.slots) return false;
      const t = run.talismans[Math.floor(runRandom(run) * run.talismans.length)];
      const copy = { id: t.id, v: 0, ...(t.stk && t.stk !== 'eterno' ? { stk: t.stk } : {}), ...(t.stk === 'efimero' ? { left: t.left } : {}) }; // la copia de un efímero o de alquiler lo sigue siendo
      const d = talismanById(t.id);
      if (d.onRoundStart) d.onRoundStart(copy);
      run.talismans.push(copy);
      return true;
    } },
].map((r) => ({ ...r, when: 'shop' }));
