import { relicById } from './index.js';

/** Te quedas la reliquia: cuenta para siempre en esta partida. */
export function buyRelic(run, id) {
  const r = relicById(id);
  if (!r || (run.relics || []).includes(id)) return false;
  run.relics = [...(run.relics || []), id];
  if (r.apply) r.apply(run);
  if (run.relicOffer) run.relicOffer.bought = true;
  return true;
}
