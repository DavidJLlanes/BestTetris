import { canPlace } from '../../src/mosaico/core/board/canPlace.js';
import { clearableLines } from '../../src/mosaico/core/board/clearableLines.js';
import { lineCells } from '../../src/mosaico/core/board/lineCells.js';
import { rotatePiece } from '../../src/mosaico/core/shapes/rotatePiece.js';
import { rotateSlot } from '../../src/mosaico/core/game/rotateSlot.js';
import { fitsAnywhere } from '../../src/mosaico/core/board/fitsAnywhere.js';
import { makePiece } from '../../src/mosaico/core/shapes/makePiece.js';

const BIG = [makePiece('bloque'), makePiece('barra'), makePiece('barra', 1)]; // ¿queda sitio para lo grande?

const NEAR = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];

/** Contacto de la pieza con bordes y bloques (cuanto más encajada, mejor). */
function snug(grid, size, piece, x, y) {
  const own = new Set(piece.cells.map(([cx, cy]) => (y + cy) * size + x + cx));
  let n = 0;
  for (const [cx, cy] of piece.cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const px = x + cx + dx, py = y + cy + dy;
    if (own.has(py * size + px) && px >= 0 && px < size) continue;
    if (px < 0 || py < 0 || px >= size || py >= size || grid[py * size + px]) n++;
  }
  return n;
}

/** Huecos sueltos (vacíos rodeados por los 4 lados) y casillas libres tras la jugada. */
function shape(g, size) {
  let holes = 0, free = 0;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    if (g[y * size + x]) continue;
    free++;
    const shut = [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dy]) => { const px = x + dx, py = y + dy; return px < 0 || py < 0 || px >= size || py >= size || g[py * size + px]; });
    if (shut) holes++;
  }
  return { holes, free };
}

/** Lo que vale para los objetivos del nivel limpiar estas casillas con esta pieza. */
function goalValue(game, piece, cells, n) {
  const want = new Set(game.goals.map((o) => o.kind)), t = game.tiles, size = game.size;
  let v = 0;
  for (const i of cells) {
    const k = t[i] && t[i].k;
    if (k === 'gem' && want.has('gems')) v += 90;
    if (k === 'ice' && want.has('ice')) v += t[i].n > 1 ? 50 : 80;
    if (k === 'bomb') v += 200 / Math.max(1, t[i].n - 1);
    for (const [dx, dy] of NEAR) {
      const x = (i % size) + dx, y = Math.floor(i / size) + dy;
      if (x >= 0 && y >= 0 && x < size && y < size && t[y * size + x] && t[y * size + x].k === 'lock') v += want.has('locks') ? 40 : 10;
    }
  }
  if (n && game.goals.some((o) => o.kind === 'color' && o.color === piece.color)) v += 150 * n;
  if (n >= 2 && want.has('multi')) v += 160;
  if (n && want.has('combo')) v += 40 * (game.combo + 1);
  return v;
}

/** Peso de cada fila y columna por lo que hay en ella que interesa limpiar (bombas, cuanto antes). */
function lineWeights(game) {
  const size = game.size, want = new Set(game.goals.map((o) => o.kind));
  const rows = new Array(size).fill(0), cols = new Array(size).fill(0);
  game.tiles.forEach((t, i) => {
    if (!t) return;
    let w = 0;
    if (t.k === 'bomb') w = 60 / Math.max(1, t.n - 2);
    else if ((t.k === 'gem' && want.has('gems')) || (t.k === 'ice' && want.has('ice'))) w = 6;
    rows[Math.floor(i / size)] += w; cols[i % size] += w;
  });
  return { rows, cols };
}

/** Mejor jugada con las piezas de `tray`: líneas, objetivos, sin huecos sueltos y con sitio libre. */
function bestOf(game, tray) {
  const size = game.size, lw = lineWeights(game);
  let best = null;
  tray.forEach((p, slot) => {
    if (!p) return;
    for (let y = 0; y <= size - p.h; y++) for (let x = 0; x <= size - p.w; x++) {
      if (!canPlace(game.grid, size, p, x, y)) continue;
      const g = game.grid.slice();
      for (const [cx, cy] of p.cells) g[(y + cy) * size + x + cx] = p.color;
      const lines = clearableLines(g, game.tiles, size), n = lines.rows.length + lines.cols.length;
      const cells = lineCells(size, lines);
      const gv = goalValue(game, p, cells, n);
      for (const i of cells) if (!(game.tiles[i] && (game.tiles[i].k === 'stone' || (game.tiles[i].k === 'ice' && game.tiles[i].n > 1)))) g[i] = 0;
      const s = shape(g, size);
      const rest = tray.filter((q, k) => q && k !== slot);
      const stuck = rest.filter((q) => !fitsAnywhere(g, size, q)).length; // no dejar sin sitio a las otras piezas
      const room = BIG.filter((q) => fitsAnywhere(g, size, q)).length;
      const aim = p.cells.reduce((a, [cx, cy]) => a + lw.rows[y + cy] + lw.cols[x + cx], 0); // acercarse a lo que hay que limpiar
      const v = n * 120 + gv + aim + snug(game.grid, size, p, x, y) * 4 - s.holes * 30 - stuck * 600 + room * 15 + p.cells.length;
      if (!best || v > best.v) best = { slot, x, y, v };
    }
  });
  return best;
}

/**
 * Jugador automático que persigue los objetivos del nivel (gemas, hielo, candados, bombas, color,
 * dobles y combos) y evita dejar huecos. Si nada cabe y quedan giros, gira la mejor pieza.
 */
export function goalBotMove(game) {
  const best = bestOf(game, game.tray);
  if (best || !(game.spins > 0)) return best;
  for (let turns = 1; turns <= Math.min(3, game.spins); turns++) {
    const tray = game.tray.map((p) => { let q = p; for (let k = 0; q && k < turns; k++) q = rotatePiece(q); return q; });
    const m = bestOf(game, tray);
    if (m) { for (let k = 0; k < turns; k++) rotateSlot(game, m.slot); return m; }
  }
  return null;
}
