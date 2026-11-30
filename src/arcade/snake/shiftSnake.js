/** Mueve la serpiente, los astros y los restos con el tablero; f(y) da la fila nueva. */
export function shiftSnake(g, f) {
  const c = g.custom, s = c.snake;
  if (s) {
    s.body = s.body.map(([x, y]) => [x, f(y)]);
    s.prev = s.body.map((p) => p.slice()); // sin deslizar: la serpiente baja junto con el tablero
    s.route = [];
  }
  for (const a of c.astros) a.y = f(a.y);
  if (c.wreck) c.wreck.cells = c.wreck.cells.map(([x, y]) => [x, f(y)]);
}
