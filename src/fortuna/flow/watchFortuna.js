import { on, emit } from '../../app/bus.js';
import { getRun, getMeta, saveFortuna, inSandbox } from '../run/fortunaStore.js';
import { finishRound } from '../run/finishRound.js';
import { recordMeta } from './recordMeta.js';
import { renderResult } from '../ui/result/renderResult.js';
import { ui } from './state.js';
import { contratoById } from '../config/contratos.js';
import { roundSummary } from '../contratos/roundSummary.js';

/**
 * Al terminar una ronda: la partida guardada recoge lo ganado (monedas, talismanes que crecieron,
 * cristales rotos) y pasa a la tienda, a la victoria o al final. Avisa con el evento 'fortuna'.
 */
export function watchFortuna() {
  on('finish', ({ game }) => {
    if (!game.hooks.fortuna) return;
    const run = getRun(), c = game.custom, meta = getMeta();
    if (!run) return;
    const before = run.coins;
    run.talismans = c.run.talismans; // los que crecen guardan lo ganado en la ronda
    run.runas = c.run.runas || []; // las runas gastadas jugando no vuelven (y las de sellos azules se quedan)
    run.levels = c.run.levels; // los sellos violeta suben jugadas
    const result = { won: game.won, left: Math.max(0, c.limit - game.stats.pieces), coins: c.coins, breaks: c.breaks, plays: c.plays, lines: c.lines, bestPlay: c.bestPlay, bestName: c.bestName, runasUsed: c.runasUsed, discarded: c.discarded };
    const k = c.contract && contratoById(c.contract);
    if (k && game.won && k.met(roundSummary(c, result.left))) result.contract = k.id; // contrato cumplido
    const snapshot = { sala: run.sala, ronda: run.ronda, target: c.target, score: game.score, guardian: c.guardian };
    const out = finishRound(run, result);
    const practice = inSandbox();
    if (!practice) recordMeta(meta, run, out, Math.max(0, run.coins - before));
    saveFortuna();
    ui.result = { ...out, ...snapshot, run, result, at: Date.now() };
    renderResult(ui.result);
    emit('fortuna', { kind: 'round', run, meta, won: out.won, final: out.final, guardian: c.guardian, broken: out.broken || [], game, practice });
  });
}
