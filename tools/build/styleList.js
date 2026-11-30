/** Hojas de estilo que carga dev.html, en su orden (el orden importa para la cascada). */
export function styleList(html) {
  return [...html.matchAll(/<link rel="stylesheet" href="(styles\/[^"]+)">/g)].map((m) => m[1]);
}
