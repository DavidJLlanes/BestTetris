import { relicById } from '../reliquias/index.js';
import { talismanIcon } from './icons/talismanIcons.js';
import { esc } from './esc.js';

/** Chips de las reliquias que tienes (o una nota si aún no hay). */
export function relicList(run) {
  const list = (run.relics || []).map(relicById).filter(Boolean);
  if (!list.length) return '<small class="f-note">Aún no tienes reliquias.</small>';
  return list.map((r) => `<span class="f-relic" style="--tc:${r.color}" title="${esc(r.desc)}">${talismanIcon(r.icon)}<b>${esc(r.name)}</b></span>`).join('');
}
