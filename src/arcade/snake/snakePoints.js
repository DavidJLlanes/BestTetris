/** Centro de cada trozo de la serpiente en este instante (deslizando de su casilla anterior a la nueva). */
export function snakePoints(s) {
  const k = Math.min(1, s.t), e = k * k * (3 - 2 * k); // suave al salir y al llegar
  return s.body.map(([x, y], i) => {
    const [px, py] = s.prev[i] || s.prev[s.prev.length - 1] || [x, y];
    return [px + (x - px) * e + 0.5, py + (y - py) * e + 0.5];
  });
}
