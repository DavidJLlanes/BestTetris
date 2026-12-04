import { roundReward } from './roundReward.js';
import { rollEvent } from '../encrucijadas/rollEvent.js';
import { contratoById } from '../config/contratos.js';
import { tickStickers } from '../pegatinas/tickStickers.js';
import { talismanById } from '../talismans/index.js';
import { SALAS, MIN_DECK } from '../config/balance.js';

/**
 * Cierra una ronda en la partida. Si se gana: talismanes que crecen, monedas cobradas y paso a la
 * tienda (o victoria al vencer al guardián de la última sala). Si se pierde, la partida acaba.
 * result: { won, left, coins (ganadas en la ronda), breaks (cartas rotas), stats }. Devuelve el resumen.
 */
export function finishRound(run, result) {
  for (const u of result.breaks) { // el cristal roto se va, pero la bolsa nunca baja del mínimo
    if (run.deck.length <= MIN_DECK) break;
    run.deck = run.deck.filter((c) => c.u !== u);
  }
  run.coins += result.coins;
  run.stats.coins += result.coins;
  const s = run.stats;
  s.plays += result.plays; s.lines += result.lines;
  s.runas = (s.runas || 0) + (result.runasUsed || 0);
  if (result.bestPlay > s.bestPlay) { s.bestPlay = result.bestPlay; s.bestName = result.bestName; }
  if (!result.won) { run.phase = 'over'; return { won: false, final: false, reward: null }; }
  run.bonusCoins = 0;
  for (const t of run.talismans) { const d = talismanById(t.id); if (d && d.onRoundWon) d.onRoundWon(t, run); }
  tickStickers(run); // los efímeros se gastan (el alquiler lo cobra roundReward)
  for (const t of run.talismans) if (t.stk === 'eterno') delete t.dead; // los eternos no se rompen
  const broken = run.talismans.filter((t) => t.dead).map((t) => t.id);
  run.talismans = run.talismans.filter((t) => !t.dead); // la Copa de cristal puede romperse
  const k = result.contract && contratoById(result.contract);
  run.contractStreak = k ? (run.contractStreak || 0) + 1 : 0;
  if (k) s.contracts = (s.contracts || 0) + 1;
  const reward = roundReward(run, { left: result.left, coinsNow: run.coins, bonus: run.bonusCoins, contract: k ? k.reward : 0 });
  run.coins = Math.max(0, run.coins + reward.total); // el alquiler puede dejarte a cero, nunca en negativo
  s.coins += Math.max(0, reward.total);
  s.rounds++;
  if (run.ronda === 2) s.bosses++;
  const final = run.ronda === 2 && run.sala === SALAS && !run.endless;
  run.phase = final ? 'won' : 'shop';
  run.shop = null;
  if (run.ronda === 2 && !final && !run.tutorial) rollEvent(run); // tras el guardián, una encrucijada
  return { won: true, final, reward, broken, contract: k ? k.id : null };
}
