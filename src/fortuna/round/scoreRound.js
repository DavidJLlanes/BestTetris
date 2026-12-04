import { findFullRows } from '../../core/board/findFullRows.js';
import { buildPlay } from './buildPlay.js';
import { scoreCascade } from '../score/scoreCascade.js';
import { talismanById } from '../talismans/index.js';
import { applySeals } from './applySeals.js';
import { contratoById } from '../config/contratos.js';
import { roundSummary } from '../contratos/roundSummary.js';
import { roundRng } from './roundRng.js';

/** Avisa en cuanto se cumple el contrato de la ronda (los de final de ronda se miran al acabar). */
function checkContract(g, c, left) {
  const k = c.contract && !c.contractDone && contratoById(c.contract);
  if (!k || k.end || !k.met(roundSummary(c, left))) return;
  c.contractDone = true;
  g.emit('fortunaContract', { id: k.id, reward: k.reward });
}

/** Lo que miran los talismanes de la segunda hornada: descartes, runas, líneas y mejoras. */
export const extraState = (c) => ({
  discardsLeft: c.discards, discarded: c.discarded,
  runas: (c.run.stats.runas || 0) + c.runasUsed,
  linesTotal: (c.run.stats.lines || 0) + c.lines,
  modsInDeck: c.run.deck.filter((x) => x.mod).length,
  relics: (c.run.relics || []).length,
  crossings: c.run.crossings || 0,
});

/** Cada talismán que crece mira cada pieza fijada, haga líneas o no. */
function placeTalismans(c, play) {
  c.run.talismans.forEach((t, i) => { const d = talismanById(t.id); if (d && d.onPlace && i >= c.mute) d.onPlace(t, { play }); });
}

/**
 * Cuenta la jugada de Fortuna (gancho scorePlay del núcleo): puntos × mult con su cascada. La
 * cascada se guarda para la pantalla y retiene la limpieza mientras se enseña (holdT).
 */
export function scoreRound(g, lines, tspin) {
  const c = g.custom;
  c.streak = lines ? c.streak + 1 : -1;
  if (!lines) { placeTalismans(c, { lines: 0, streak: 0 }); return { points: 0, label: '', combo: -1, b2b: false, backToBack: false, comboCount: 0 }; }
  const play = buildPlay(g, findFullRows(g.board), tspin);
  placeTalismans(c, play);
  const left = Math.max(0, c.limit - g.stats.pieces);
  const cascade = scoreCascade(play, {
    levels: c.run.levels, talismans: c.run.talismans, coins: c.run.coins + c.coins, left,
    deckSize: c.run.deck.length, mute: c.mute, noSimple: c.noSimple, noMods: c.noMods, rng: roundRng(g), boost: c.boost, ...extraState(c),
  });
  c.boost.x = 1; // el eco rúnico vale para una sola jugada
  c.nth++; c.plays++; c.lines += lines;
  c.kinds[play.kind] = (c.kinds[play.kind] || 0) + 1; // para los contratos
  c.maxStreak = Math.max(c.maxStreak, c.streak);
  if (play.color) c.colors++;
  c.coins += cascade.coins;
  c.breaks.push(...cascade.breaks);
  applySeals(g, cascade);
  if (cascade.total > c.bestPlay) { c.bestPlay = cascade.total; c.bestName = cascade.name; }
  c.cascade = { ...cascade, play, at: g.time };
  c.holdT = (cascade.steps.length + 2) * c.step;
  g.emit('fortunaPlay', { cascade: c.cascade, practice: !!c.run.tutorial });
  checkContract(g, c, left);
  return { points: cascade.total, label: '', combo: c.streak, b2b: false, backToBack: false, comboCount: c.streak };
}
