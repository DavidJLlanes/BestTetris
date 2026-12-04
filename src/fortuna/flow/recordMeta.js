import { RISKS } from '../config/risks.js';
import { recordHistory } from './recordHistory.js';
import { recordDaily } from '../daily/markDaily.js';
import { addMastery } from '../mastery/addMastery.js';

/** Apunta en las marcas de Fortuna lo que acaba de pasar en una ronda. */
export function recordMeta(meta, run, out, coinsEarned) {
  meta.bestSala = Math.max(meta.bestSala || 0, run.sala);
  meta.bestPlay = Math.max(meta.bestPlay || 0, run.stats.bestPlay);
  meta.coinsTotal = (meta.coinsTotal || 0) + coinsEarned;
  meta.used = [...new Set([...(meta.used || []), ...run.talismans.map((t) => t.id)])]; // colección: talismanes que has llevado
  if (out.won && out.contract) { meta.contracts = (meta.contracts || 0) + 1; meta.contractKinds = [...new Set([...(meta.contractKinds || []), out.contract])]; }
  if (out.won) out.mastered = addMastery(meta, run); // maestría: rondas ganadas con cada talismán
  if (out.final || !out.won) recordHistory(meta, run, out);
  if (run.daily && (out.final || !out.won)) recordDaily(meta, run, !!(out.final || run.endless));
  if (out.won && run.ronda === 2 && run.bosses[run.sala]) meta.beaten = [...new Set([...(meta.beaten || []), run.bosses[run.sala]])];
  if (out.final && run.challenge) {
    meta.challenges = [...new Set([...(meta.challenges || []), run.challenge])];
    return;
  }
  if (out.final) {
    meta.wins = (meta.wins || 0) + 1;
    meta.winsByRisk[run.risk] = (meta.winsByRisk[run.risk] || 0) + 1;
    meta.winsByBolsa = meta.winsByBolsa || {};
    meta.winsByBolsa[run.bolsaId] = (meta.winsByBolsa[run.bolsaId] || 0) + 1;
    if (run.risk <= (meta.maxRisk || 1)) meta.maxRisk = Math.min(RISKS.length, Math.max(meta.maxRisk || 1, run.risk + 1)); // solo abre el siguiente si este ya lo tenías (la del día o un código pueden traer uno cerrado)
  }
}
