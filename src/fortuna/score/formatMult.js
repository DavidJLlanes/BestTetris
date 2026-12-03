/** Multiplicador legible en español: 1,5 · 12 · 3,25 (como mucho dos decimales). */
export function formatMult(v) {
  const r = Math.round(v * 100) / 100;
  return String(r).replace('.', ',');
}
