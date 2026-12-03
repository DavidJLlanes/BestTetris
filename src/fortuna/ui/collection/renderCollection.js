import { $ } from '../../../util/dom.js';
import { TALISMANS } from '../../talismans/index.js';
import { unlockedTalismans } from '../../unlock/unlockedTalismans.js';
import { talismanCard } from '../talismanCard.js';
import { trophyName } from '../trophyName.js';
import { getMeta } from '../../run/fortunaStore.js';
import { GUARDIAN_IDS } from '../../config/guardians.js';

/** Todos los talismanes: los abiertos con su efecto (✓ si ya lo has llevado) y los cerrados con el trofeo que los abre. */
export function renderCollection() {
  const open = unlockedTalismans();
  const meta = getMeta(), used = new Set(meta.used || []);
  $('fc-kicker').textContent = `${open.size}/${TALISMANS.length} abiertos · ${used.size} usados · ${(meta.beaten || []).length}/${GUARDIAN_IDS.length} guardianes`;
  const mark = '<em class="fc-used" title="Ya lo has llevado en una partida">✓</em>';
  $('fc-grid').innerHTML = TALISMANS.map((t) => talismanCard(t.id, open.has(t.id) ? { extra: used.has(t.id) ? mark : '' } : { locked: true, hint: `Se abre con el trofeo «${trophyName(t.unlock)}»` })).join('');
}
