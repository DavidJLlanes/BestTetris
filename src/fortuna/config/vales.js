import { improveRandom } from '../runas/improveRandom.js';
import { runPick } from '../run/runRandom.js';
import { MOD_IDS } from './mods.js';
import { RUNAS, RUNA_SLOTS } from '../runas/index.js';

/**
 * Vales: lo que te llevas si te saltas una ronda (no la del guardián). Saltar no da monedas de
 * ronda, así que cada vale tiene que compensar. give(run) lo aplica; pack: abre ese sobre gratis.
 */
export const VALES = [
  { id: 'monedas', name: 'Bolsa de monedas', desc: '+8 monedas', icon: 'coin', color: '#ffb13d', give: (run) => { run.coins += 8; } },
  { id: 'runas', name: 'Sobre de runas', desc: 'Un sobre de runas gratis', icon: 'moon', color: '#a98bff', pack: 'runas' },
  { id: 'talismanes', name: 'Sobre de talismanes', desc: 'Un sobre de talismanes gratis', icon: 'crown', color: '#ffd34f', pack: 'talismanes' },
  { id: 'prismas', name: 'Sobre de prismas', desc: 'Un sobre de prismas gratis', icon: 'gem', color: '#46e6ff', pack: 'prismas' },
  { id: 'joyeria', name: 'Joyería', desc: '3 piezas al azar de tu bolsa se mejoran', icon: 'jewel', color: '#ff5fdc', give: (run) => { for (let i = 0; i < 3; i++) improveRandom(run, runPick(run, MOD_IDS), 1); } },
  { id: 'mano', name: 'Mano libre', desc: '+1 descarte en todas las rondas', icon: 'pocket', color: '#ff8fa3', give: (run) => { run.discards = (run.discards ?? 3) + 1; } },
  { id: 'runa', name: 'Runa sorpresa', desc: 'Una runa al azar (si te cabe)', icon: 'moon', color: '#9fe8ff', give: (run) => { run.runas = run.runas || []; if (run.runas.length < (run.runaSlots || RUNA_SLOTS)) run.runas.push(runPick(run, RUNAS).id); } },
  { id: 'inversion', name: 'Inversión', desc: '+2 al tope de intereses (de 5 a 7)', icon: 'safe', color: '#5cff9d', give: (run) => { run.interestMax = (run.interestMax ?? 5) + 2; } },
];
export const valeById = (id) => VALES.find((v) => v.id === id);
