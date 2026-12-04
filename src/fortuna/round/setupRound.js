import { TOTAL, COLS } from '../../config/board.js';
import { talismanById } from '../talismans/index.js';
import { STEP, DISCARDS } from '../config/balance.js';
import { riskRules } from '../config/risks.js';
import { contractFor } from '../contratos/contractFor.js';

/**
 * Estado de una ronda (g.custom): la bolsa que se va sacando, qué carta es cada bloque del
 * tablero (para las mejoras), la escalera, la cascada en curso y lo ganado en la ronda.
 */
export function setupRound(g, rr, { target, limit, guardian }) {
  const c = g.custom;
  Object.assign(c, {
    run: rr, target, limit, guardian: guardian ? guardian.id : null,
    mute: guardian && guardian.mute ? guardian.mute : 0, noSimple: (guardian && guardian.noSimple) || false,
    noMods: !!(guardian && guardian.noMods), noRunas: !!(guardian && guardian.noRunas),
    pile: [], drawn: 0, cardQueue: [], curCard: null, holdCard: null, fromHold: false,
    grid: Array.from({ length: TOTAL }, () => Array(COLS).fill(null)),
    streak: -1, nth: 0, coins: 0, breaks: [], plays: 0, lines: 0, bestPlay: 0, bestName: '',
    holdT: 0, step: STEP, lock: null, cascade: null,
    boost: { x: 1, round: 0 }, discards: guardian && guardian.noDiscard ? 0 : Math.max(0, (rr.discards ?? DISCARDS) + riskRules(rr.risk).discardsDelta), discarded: 0, runasUsed: 0, extra: 0,
    kinds: {}, maxStreak: -1, colors: 0, contract: (contractFor(rr) || {}).id || null, contractDone: false,
  });
  for (const t of rr.talismans) { const d = talismanById(t.id); if (d && d.onRoundStart) d.onRoundStart(t, rr); }
}
