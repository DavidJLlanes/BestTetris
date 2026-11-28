import { playSfx, menuNote } from '../../audio/index.js';

/**
 * Sonido al mover el foco. En la pantalla principal es una nota de la escala del menú, más aguda
 * cuanto más a la derecha y arriba está lo enfocado; en el resto, el clic de siempre.
 */
export function focusNote(el, soft = false) {
  if (!el.closest('#ov-menu')) { playSfx('focus'); return; }
  const r = el.getBoundingClientRect();
  const x = (r.left + r.width / 2) / innerWidth, y = 1 - (r.top + r.height / 2) / innerHeight;
  menuNote(Math.min(1, Math.max(0, x * 0.6 + y * 0.4)), soft);
}
