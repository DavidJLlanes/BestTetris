import { stepFamily } from './familyTabs.js';

const MIN = 56;   // px de recorrido horizontal
const RATIO = 1.6; // tiene que ser claramente más horizontal que vertical

/** Deslizar el dedo a izquierda o derecha sobre las tarjetas cambia de familia. */
export function swipeFamilies(el) {
  let start = null;
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') start = { x: e.clientX, y: e.clientY }; }, { passive: true });
  el.addEventListener('pointerup', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) < MIN || Math.abs(dx) < Math.abs(dy) * RATIO) return;
    el.dataset.swiped = '1'; // la tarjeta bajo el dedo no se abre
    setTimeout(() => delete el.dataset.swiped, 50);
    stepFamily(dx < 0 ? 1 : -1);
  });
  el.addEventListener('pointercancel', () => { start = null; });
}
