import { modeIcon } from './modeIcons.js';
import { modeStyle } from './modeStyle.js';
import { modeArtSvg } from './modeArtSvg.js';
import { familyOf } from '../../config/families.js';
import { LOCK_ICON } from './lockIcon.js';

/**
 * Una tarjeta de modo, tipo póster: icono y nombre arriba, la descripción, la insignia de récord
 * y la ilustración del modo abajo a la derecha. Lleva su familia para el menú por pestañas.
 * wide = ocupa las dos columnas (primera tarjeta de una familia con número impar de modos).
 * short = nombre corto para las tarjetas estrechas del móvil (si el nombre entero no cabe).
 */
export function modeCardHtml({ id, name, short = '', description, attrs = `data-mode="${id}"`, best = `data-best="${id}"`, featured = false, ribbon = '', wide = false }, i) {
  const [c1, c2, anim] = modeStyle(id);
  return `
    <button class="mode${featured ? ' featured' : ''}${wide ? ' wide' : ''}" ${attrs} data-family="${familyOf(id)}" data-anim="${anim}" style="--c1:${c1};--c2:${c2};--i:${i}">
      <span class="mode-glow" aria-hidden="true"></span>
      ${modeArtSvg(id)}
      <span class="mode-head"><span class="mode-icon">${modeIcon(id)}</span><span class="mode-name">${short ? `<span class="nm-full">${name}</span><span class="nm-short">${short}</span>` : name}</span></span>
      ${ribbon ? `<em class="mode-ribbon">${ribbon}</em>` : ''}
      <small class="mode-desc" data-desc="${description}">${description}</small>
      <span class="mode-lock" aria-hidden="true">${LOCK_ICON}</span>
      <small class="mode-best" ${best}></small>
      <span class="mode-sheen" aria-hidden="true"></span>
    </button>`;
}
