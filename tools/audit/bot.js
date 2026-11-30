/**
 * Jugador automático para la auditoría: para cada pieza mira todas las posiciones finales
 * alcanzables, y para cada una la mejor de la pieza siguiente (dos jugadas de profundidad).
 * Valora altura, huecos, rugosidad y líneas. Solo se usa en tools/audit.
 */
import { placements } from '../../src/puzzles/solver/placements.js';
import { pieceCells } from '../../src/core/pieces/pieceCells.js';
import { createPiece } from '../../src/core/pieces/createPiece.js';
import { collides } from '../../src/core/pieces/collides.js';
import { holdPiece } from '../../src/core/game/holdPiece.js';

/** Tablero tras fijar unas celdas y limpiar las filas llenas, y cuántas se limpiaron. */
function place(board, cells) {
  const b = board.map((r) => r.slice());
  cells.forEach(([x, y]) => { if (y >= 0) b[y][x] = 'X'; });
  const rows = b.filter((r) => !r.every(Boolean));
  const full = b.length - rows.length;
  while (rows.length < b.length) rows.unshift(Array(10).fill(null));
  return { board: rows, full };
}

function value(board, full) {
  let agg = 0, holes = 0, bump = 0, prev = null, maxH = 0;
  const hs = [];
  for (let x = 0; x < 10; x++) {
    let h = 0, seen = false;
    for (let y = 0; y < board.length; y++) {
      if (board[y][x]) { if (!seen) { h = board.length - y; seen = true; } } else if (seen) holes++;
    }
    agg += h; maxH = Math.max(maxH, h); hs.push(h);
    if (prev !== null) bump += Math.abs(h - prev);
    prev = h;
  }
  // Pozos de una columna: sin giros nada los rellena (el borde cuenta como pared alta)
  let wells = 0;
  for (let x = 0; x < 10; x++) { const l = x ? hs[x - 1] : 99, r = x < 9 ? hs[x + 1] : 99; wells += Math.max(0, Math.min(l, r) - hs[x]); }
  return 0.76 * full - 0.51 * agg - 0.72 * holes - 0.18 * bump - (WELLS ? 0.4 * wells : 0) - (maxH > 14 ? 8 : 0);
}

const WELLS = typeof process === 'undefined' || process.env.WELLS !== '0'; // también corre en el navegador

/** Copia sin efectos: sin avisos ni ganchos que disparen (Invasión dispara al girar). */
// Copia mínima (solo lo que miran mover y girar): copiar el estado entero en cada paso de la búsqueda era lentísimo
const quiet = (g, board, cur) => ({ board, cur, rules: g.rules, hooks: {}, emit: () => {}, resets: 0, lockTimer: 0, lowestY: cur ? cur.y : 0, lastRotate: g.lastRotate, lastKick: g.lastKick });

/** Posiciones de una pieza soltada en vertical desde arriba (rápido; para mirar por delante). */
function drops(g, board, type) {
  const out = [], p = createPiece(type), rots = g.rules.rotate === false ? 1 : 4;
  for (let rot = 0; rot < rots; rot++) for (let x = -2; x < 10; x++) {
    let y = p.y;
    if (collides(board, p, rot, x, y)) continue;
    while (!collides(board, p, rot, x, y + 1)) y++;
    out.push({ cur: { type, rot, x, y } });
  }
  return out;
}

function best(g, board, type, depth) {
  let top = { v: -1e9 };
  for (const s of drops(g, board, type)) {
    const r = place(board, pieceCells(s.cur));
    let v = value(r.board, r.full);
    if (depth > 1 && g.queue[0]) v = Math.max(v, best(g, r.board, g.queue[0], 1).v) + v * 0.1;
    if (v > top.v) top = { v, s };
  }
  return top;
}

export { quiet };

/** Coloca la pieza activa en la mejor posición (sin soltarla). Devuelve false si no hay. */
export function aim(g) {
  if (!g.cur) return false;
  if (g.cur.type === 'K') return aimComet(g);
  // Reserva: si la otra pieza (la guardada o la siguiente) encaja claramente mejor, se cambia
  const other = g.hold || g.queue[0];
  if (g.rules.hold && !g.holdUsed && other && other !== g.cur.type && other !== 'K'
    && best(g, g.board, other, 2).v > best(g, g.board, g.cur.type, 2).v + 0.5 && holdPiece(g) && g.cur && !g.over) return aim(g);
  if (g.over) return false; // la pieza de la reserva ya no cabía
  const quietG = quiet(g, g.board, { ...g.cur });
  let top = { v: -Infinity };
  for (const s of placements(quietG)) {
    const r = place(g.board, pieceCells(s.cur));
    let v = value(r.board, r.full);
    if (g.queue[0]) v = best(g, r.board, g.queue[0], 1).v + v * 0.1;
    if (v > top.v) top = { v, s };
  }
  if (!top.s) return false;
  Object.assign(g.cur, { x: top.s.cur.x, y: top.s.cur.y, rot: top.s.cur.rot });
  g.lastRotate = top.s.lastRotate; g.lastKick = top.s.lastKick;
  return true;
}

/** Cometa: a la columna con más roca debajo (rompe toda su columna al fijarse). */
function aimComet(g) {
  const quietG = quiet(g, g.board, { ...g.cur });
  let top = null, most = -1;
  for (const s of placements(quietG)) {
    const [[x, y]] = pieceCells(s.cur);
    let rock = 0;
    for (let yy = y + 1; yy < g.board.length; yy++) if (g.board[yy][x] && g.board[yy][x] !== 'X') rock += g.board[yy][x] === 'G' ? 3 : 1;
    if (rock > most) { most = rock; top = s; }
  }
  if (!top) return false;
  Object.assign(g.cur, { x: top.cur.x, y: top.cur.y, rot: top.cur.rot });
  return true;
}
