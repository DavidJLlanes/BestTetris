/** Líneas hechas desde la última vez que se preguntó (para reaccionar a cada limpieza en onTick). */
export function linesDelta(g) {
  const c = g.custom;
  const d = g.lines - (c.seenLines || 0);
  c.seenLines = g.lines;
  return d;
}
