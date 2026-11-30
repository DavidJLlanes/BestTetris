/** Segundos que tarda la pieza en bajar una fila sola, según el nivel. */
export function gravityInterval(level, fixedInterval = null) {
  if (fixedInterval) return fixedInterval;
  // A partir del nivel 20 ya es caída instantánea; el tope evita que la base se haga negativa en niveles altísimos
  const n = Math.min(level, 20) - 1;
  return Math.pow(0.8 - n * 0.007, n);
}
