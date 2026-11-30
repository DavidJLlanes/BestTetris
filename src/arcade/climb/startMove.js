import { CLIMB } from './config.js';

/** Empieza a moverse hacia m: guarda de dónde sale para animar el paso, el salto o la caída. */
export function startMove(g, m) {
  const h = g.custom.hero;
  h.fx = h.x; h.fy = h.y;
  h.face = m.x > h.x ? 1 : m.x < h.x ? -1 : h.face;
  h.x = m.x; h.y = m.y;
  h.kind = m.kind;
  h.t = 0;
  h.dur = m.kind === 'walk' ? CLIMB.walk : m.kind === 'jump' ? CLIMB.jump : 0.14 + CLIMB.fallPerRow * Math.abs(m.y - h.fy);
  if (m.kind === 'jump') { g.stats.jumps = (g.stats.jumps || 0) + 1; g.emit('heroJump', { x: h.fx, y: h.fy }); }
}
