import { SHAPES } from '../../config/shapes.js';
import { variants } from './variants.js';

/** Pieza de la bandeja: forma, orientación, celdas, ancho, alto y color. */
export function makePiece(shape, rot = 0) {
  const def = SHAPES[shape];
  const vs = variants(def.rows);
  const r = ((rot % vs.length) + vs.length) % vs.length;
  const cells = vs[r];
  return {
    shape, rot: r, cells, color: def.color, gem: -1,
    w: Math.max(...cells.map((c) => c[0])) + 1,
    h: Math.max(...cells.map((c) => c[1])) + 1,
  };
}
