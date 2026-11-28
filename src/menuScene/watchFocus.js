import { scene } from './state.js';

const colorOf = (el) => el.style.getPropertyValue('--c1') || getComputedStyle(el).getPropertyValue('--fc') || '#ffffff';

/**
 * Las piezas del fondo reaccionan a lo que eliges: al enfocar o señalar una tarjeta (o el botón
 * Jugar) se acercan despacio hacia ella y se enciende una luz suave de su color detrás.
 */
export function watchSceneFocus() {
  const menu = document.getElementById('ov-menu');
  const aim = (el) => {
    const t = el && el.closest('.mode, .play-btn, .fam, .hero-sky');
    if (!t || !scene.canvas) { scene.focus.on = false; return; }
    const c = scene.canvas.getBoundingClientRect(), r = t.getBoundingClientRect();
    Object.assign(scene.focus, { on: true, x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top, color: colorOf(t).trim() || '#ffffff' });
  };
  menu.addEventListener('focusin', (e) => aim(e.target));
  menu.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') aim(e.target); });
  menu.addEventListener('pointerleave', () => { if (!menu.contains(document.activeElement)) scene.focus.on = false; });
}
