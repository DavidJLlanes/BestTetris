/** El dibujo del explorador sigue a su casilla: andando a su ritmo y cayendo más deprisa. */
export function easeExplorer(e, dt, step) {
  const walk = dt / step;
  e.rx += Math.sign(e.x - e.rx) * Math.min(Math.abs(e.x - e.rx), walk);
  const fall = e.y > e.ry + 1.01 ? dt * 14 : walk;
  e.ry += Math.sign(e.y - e.ry) * Math.min(Math.abs(e.y - e.ry), fall);
}
