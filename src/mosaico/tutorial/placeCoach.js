import { $ } from '../../util/dom.js';

/** Coloca el bocadillo sobre las primeras filas del tablero. */
export function placeCoach(L) {
  const s = $('mz-coach').style, m = L.cell * 0.25;
  s.left = `${L.board.x + m}px`; s.top = `${L.board.y + m}px`; s.width = `${L.board.s - m * 2}px`;
}
