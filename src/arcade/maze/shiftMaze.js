/** Mueve explorador, salida y fantasmas con el tablero; f(y) da la fila nueva. */
export function shiftMaze(g, f) {
  const c = g.custom, e = c.explorer;
  const dy = f(e.y) - e.y;
  e.y += dy;
  e.ry += dy; // el dibujo baja a la vez: no parece que se caiga
  if (c.exit) c.exit.y = f(c.exit.y);
  c.route = null;
}
