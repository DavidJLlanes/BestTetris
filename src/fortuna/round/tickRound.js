/** Mientras se enseña la cascada, las filas completas se quedan encendidas sin desaparecer. */
const HOLD_AT = 0.05;

export function tickRound(g, dt) {
  const c = g.custom;
  if (!g.clearing || c.holdT <= 0) return;
  c.holdT -= dt;
  if (g.clearing.t > HOLD_AT) g.clearing.t = HOLD_AT;
}
