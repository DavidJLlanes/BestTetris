import { roundReward } from './roundReward.js';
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
  const broken = run.talismans.filter((t) => t.dead).map((t) => t.id);
  run.talismans = run.talismans.filter((t) => !t.dead); // la Copa de cristal puede romperse
  const reward = roundReward(run, { left: result.left, coinsNow: run.coins, bonus: run.bonusCoins });
  run.coins += reward.total;
  s.coins += reward.total;
  s.rounds++;
  if (run.ronda === 2) s.bosses++;
  const final = run.ronda === 2 && run.sala === SALAS && !run.endless;
  run.phase = final ? 'won' : 'shop';
  run.shop = null;
  return { won: true, final, reward, broken };
}
