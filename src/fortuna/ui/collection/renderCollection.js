import { $ } from '../../../util/dom.js';
import { TALISMANS } from '../../talismans/index.js';
import { unlockedTalismans } from '../../unlock/unlockedTalismans.js';
import { talismanCard } from '../talismanCard.js';
import { trophyName } from '../trophyName.js';

/** Todos los talismanes: los abiertos con su efecto y los cerrados con el trofeo que los abre. */
export function renderCollection() {
  const open = unlockedTalismans();
  $('fc-kicker').textContent = `${open.size} de ${TALISMANS.length} abiertos`;
  $('fc-grid').innerHTML = TALISMANS.map((t) => talismanCard(t.id, open.has(t.id) ? {} : { locked: true, hint: `Se abre con el trofeo «${trophyName(t.unlock)}»` })).join('');
}
