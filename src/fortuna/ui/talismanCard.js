import { talismanById, RARITY_NAMES } from '../talismans/index.js';
import { talismanIcon } from './icons/talismanIcons.js';
import { esc } from './esc.js';
import { EDICIONES } from '../config/ediciones.js';

/**
 * Tarjeta de talismán: icono con su color, nombre, rareza y efecto. extra = botón o precio que
 * va debajo; v = valor que ha ganado (los que crecen lo enseñan); ed = edición (brillante, holo…).
 */
export function talismanCard(id, { extra = '', v = 0, attrs = '', tag = 'div', locked = false, hint = '', ed = null } = {}) {
  const t = talismanById(id);
  const grown = v && t.onPlace ? ` · ahora +${v} mult` : v && t.onRoundWon && t.id === 'constelacion' ? ` · ahora ×${(1 + v).toFixed(2).replace('.', ',')}` : '';
  const e = !locked && ed && EDICIONES[ed];
  return `<${tag} class="ft${locked ? ' locked' : ''}${e ? ` ed ed-${ed}` : ''}" data-rarity="${t.rarity}" style="--tc:${t.color}" ${attrs}>
    <span class="ft-ico">${talismanIcon(locked ? 'lock' : t.icon)}</span>
    <span class="ft-text"><b class="ft-name">${locked ? '¿?' : esc(t.name)}${e ? `<em class="ft-edb">${e.name}</em>` : ''}</b><small class="ft-rar">${RARITY_NAMES[t.rarity]}${e ? ` · <em class="ft-ed">${e.name}: ${esc(e.desc)}</em>` : ''}</small>
    <small class="ft-desc">${esc(locked ? hint : t.desc + grown)}</small></span>${extra}</${tag}>`;
}

/** Icono redondo de talismán para la barra de la partida. */
export function talismanChip(t, slot, muted = false) {
  const d = talismanById(t.id);
  return `<span class="fchip${muted ? ' muted' : ''}${t.ed ? ` ed-${t.ed}` : ''}" data-slot="${slot}" data-rarity="${d.rarity}" style="--tc:${d.color}" title="${esc(d.name)}: ${esc(d.desc)}">${talismanIcon(d.icon)}<i class="fchip-pop"></i></span>`;
}
