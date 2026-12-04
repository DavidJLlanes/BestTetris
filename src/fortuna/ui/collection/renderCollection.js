import { $ } from '../../../util/dom.js';
import { TALISMANS } from '../../talismans/index.js';
import { unlockedTalismans } from '../../unlock/unlockedTalismans.js';
import { talismanCard } from '../talismanCard.js';
import { trophyName } from '../trophyName.js';
import { getMeta } from '../../run/fortunaStore.js';
import { GUARDIAN_IDS } from '../../config/guardians.js';
import { masteryLevel, nextStep } from '../../mastery/masteryLevel.js';

/** Progreso de maestría de un talismán, en una línea. */
function masteryNote(n = 0) {
  const next = nextStep(n);
  return next ? `Maestría: ${n}/${next} rondas ganadas para la ${['primera', 'segunda', 'tercera'][masteryLevel(n)]} estrella` : 'Maestría completa: cuesta 3 monedas menos';
}

/** Todos los talismanes: los abiertos con su efecto (✓ si ya lo has llevado) y los cerrados con el trofeo que los abre. */
export function renderCollection() {
  const open = unlockedTalismans();
  const meta = getMeta(), used = new Set(meta.used || []);
  const ms = meta.mastery || {}, stars = Object.values(ms).reduce((a, n) => a + masteryLevel(n), 0);
  $('fc-kicker').textContent = `${open.size}/${TALISMANS.length} abiertos · ${used.size} usados · ${stars}★ de maestría · ${(meta.beaten || []).length}/${GUARDIAN_IDS.length} guardianes`;
  const mark = '<em class="fc-used" title="Ya lo has llevado en una partida">✓</em>';
  $('fc-grid').innerHTML = TALISMANS.map((t) => talismanCard(t.id, open.has(t.id) ? { extra: used.has(t.id) ? mark : '', note: used.has(t.id) ? masteryNote(ms[t.id]) : '', noteKind: 'mastery' } : { locked: true, hint: `Se abre con el trofeo «${trophyName(t.unlock)}»` })).join('');
}
