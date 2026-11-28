import { decor } from '../../decor/state.js';

const EXPAND_MS = 480, FADE_MS = 300;

/** Rectángulo al que viaja la tarjeta: el tablero si se ve, si no toda la pantalla bajo la barra. */
function targetRect(to) {
  const board = document.getElementById('board-wrap');
  const r = to === 'board' && board ? board.getBoundingClientRect() : null;
  if (r && r.width > 40 && r.height > 40) return r;
  const top = document.querySelector('.topbar');
  const y = top ? top.getBoundingClientRect().bottom : 0;
  return { left: 0, top: y, width: innerWidth, height: innerHeight - y };
}

/**
 * La tarjeta elegida se convierte en el tablero: una lámina con sus colores crece desde la
 * tarjeta hasta el tablero (o la pantalla) y se desvanece dejando ver la partida.
 * Solo transform y opacity, en una capa aparte: fluido también en tabletas modestas.
 */
export function cardPortal(card, to = 'board') {
  if (decor.quality === 'low' || matchMedia('(prefers-reduced-motion: reduce)').matches || !card.animate) return;
  const from = card.getBoundingClientRect(), t = targetRect(to);
  const cs = getComputedStyle(card);
  const v = (a, b, d) => (cs.getPropertyValue(a) || cs.getPropertyValue(b) || d).trim();
  const el = document.createElement('div');
  el.className = 'card-portal';
  el.style.cssText = `left:${t.left}px;top:${t.top}px;width:${t.width}px;height:${t.height}px;--c1:${v('--c1', '--t1', '#46e6ff')};--c2:${v('--c2', '--t2', '#7a4dff')}`;
  document.body.appendChild(el);
  const sx = from.width / t.width, sy = from.height / t.height;
  const start = `translate(${from.left - t.left}px, ${from.top - t.top}px) scale(${sx}, ${sy})`;
  el.animate([{ transform: start, opacity: 0.95 }, { transform: 'none', opacity: 1 }], { duration: EXPAND_MS, easing: 'cubic-bezier(.16,1,.3,1)' });
  el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, delay: EXPAND_MS - 60, easing: 'ease-in', fill: 'forwards' })
    .finished.then(() => el.remove(), () => el.remove());
}
