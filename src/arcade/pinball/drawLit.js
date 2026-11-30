import { drawOrb } from '../render/drawOrb.js';
const GLOW = 0.55; // segundos que tarda en apagarse un parachoques

/** Parachoques recién golpeados: un destello dorado sobre el bloque que se va apagando. */
export function drawLit(ctx, g) {
  const c = g.custom;
  for (const key in c.lit) {
    const age = c.clock - c.lit[key];
    if (age > GLOW) continue;
    const [x, y] = key.split(',').map(Number), k = 1 - age / GLOW;
    drawOrb(ctx, x + 0.5, y + 0.5, 0.45 + 0.2 * (1 - k), '#ffd34f', 0.75 * k);
  }
}
