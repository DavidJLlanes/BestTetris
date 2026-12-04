import { fx } from './state.js';

const POP = 0.32, VANISH = 0.42, BAND = 0.55, TEXT = 1.6, BACK = 0.2, SPIN = 0.18, GRAVITY = 900;

/** Avanza los efectos dt segundos y retira los terminados. */
export function updateFx(dt) {
  for (const [i, t] of fx.pops) { if (t + dt > POP) fx.pops.delete(i); else fx.pops.set(i, t + dt); }
  fx.vanish = fx.vanish.filter((v) => (v.t += dt) < v.delay + VANISH);
  fx.bands = fx.bands.filter((b) => (b.t += dt) < BAND);
  fx.texts = fx.texts.filter((s) => (s.t += dt) < TEXT);
  fx.parts = fx.parts.filter((p) => {
    p.life += dt; p.vy += GRAVITY * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - dt * 1.5;
    return p.life < p.max;
  });
  if (fx.back && (fx.back.t += dt) >= BACK) fx.back = null;
  if (fx.spin && (fx.spin.t += dt) >= SPIN) fx.spin = null;
  fx.shake = Math.max(0, fx.shake - dt * 2.4);
  fx.glow = Math.max(0, fx.glow - dt * 0.9);
}

export const FX_TIME = { POP, VANISH, BAND, TEXT, BACK, SPIN };
