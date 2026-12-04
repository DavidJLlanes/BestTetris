import { runRandom, runPick } from '../run/runRandom.js';
import { usedSlots } from '../ediciones/usedSlots.js';
import { TALISMANS, talismanById } from '../talismans/index.js';
import { MOD_IDS } from '../config/mods.js';
import { SELLO_IDS } from '../config/sellos.js';
import { MIN_DECK } from '../config/balance.js';
import { improveRandom } from './improveRandom.js';
import { noTalismans } from '../run/noTalismans.js';
import { unlockedTalismans } from '../unlock/unlockedTalismans.js';

/** n cartas distintas de la bolsa al azar. */
const someCards = (run, n) => { const pool = run.deck.slice(), out = []; while (out.length < n && pool.length) out.push(pool.splice(Math.floor(runRandom(run) * pool.length), 1)[0]); return out; };

/** Talismanes abiertos (fuera del navegador, en el simulador, todos). */
const openSet = () => { try { return unlockedTalismans(); } catch { return new Set(TALISMANS.map((t) => t.id)); } };

/**
 * Runas arcanas: solo salen en el Sobre arcano. Se usan entre rondas y casi todas tienen un precio.
 * use(run) devuelve true si se ha podido.
 */
export default [
  { id: 'aura', name: 'Aura', desc: 'Un talismán tuyo sin edición pasa a ser brillante, holográfico o polícromo', icon: 'sun', color: '#ffe08a',
    use: (run) => { const free = run.talismans.filter((t) => !t.ed); if (!free.length) return false; const r = runRandom(run); runPick(run, free).ed = r < 0.5 ? 'brillante' : r < 0.85 ? 'holo' : 'policroma'; return true; } },
  { id: 'vacio', name: 'Vacío', desc: 'Un talismán tuyo al azar pasa a ser negativo (no ocupa hueco), pero te quedas sin monedas', icon: 'moon', color: '#c9c3ff',
    use: (run) => { const free = run.talismans.filter((t) => t.ed !== 'negativa'); if (!free.length) return false; runPick(run, free).ed = 'negativa'; run.coins = 0; return true; } },
  { id: 'pacto', name: 'Pacto', desc: '+1 hueco de talismán para siempre, pero un descarte menos en cada ronda', icon: 'pocket', color: '#ff5c7a',
    use: (run) => { const d = run.discards ?? 3; if (d <= 0 || noTalismans(run)) return false; run.discards = d - 1; run.slots++; return true; } },
  { id: 'forja', name: 'Forja', desc: '4 piezas al azar reciben una mejora al azar, pero otra pieza se destruye', icon: 'hammer', color: '#ff9d4f',
    use: (run) => { if (run.deck.length <= MIN_DECK) return false; for (let i = 0; i < 4; i++) improveRandom(run, runPick(run, MOD_IDS), 1); run.deck.splice(Math.floor(runRandom(run) * run.deck.length), 1); return true; } },
  { id: 'lacrado', name: 'Lacrado', desc: '3 piezas al azar reciben un sello al azar', icon: 'safe', color: '#ff4f6a',
    use: (run) => { for (const c of someCards(run, 3)) c.seal = runPick(run, SELLO_IDS); return true; } },
  { id: 'ritual', name: 'Ritual', desc: 'Todas tus jugadas suben un nivel, pero pierdes la mitad de tus monedas', icon: 'constellation', color: '#a98bff',
    use: (run) => { for (const k of Object.keys(run.levels)) run.levels[k]++; run.coins = Math.floor(run.coins / 2); return true; } },
  { id: 'alma', name: 'Alma', desc: 'Crea un talismán legendario al azar (necesita hueco)', icon: 'crown', color: '#ffd34f',
    use: (run) => {
      if (noTalismans(run) || usedSlots(run) >= run.slots) return false;
      const own = new Set(run.talismans.map((t) => t.id)), open = openSet();
      const pool = TALISMANS.filter((t) => t.rarity === 3 && open.has(t.id) && !own.has(t.id));
      if (!pool.length) return false;
      const t = { id: runPick(run, pool).id, v: 0 }, d = talismanById(t.id);
      if (d.onRoundStart) d.onRoundStart(t, run);
      run.talismans.push(t);
      run.stats.souls = (run.stats.souls || 0) + 1;
      return true;
    } },
].map((r) => ({ ...r, when: 'shop', arcane: true }));
