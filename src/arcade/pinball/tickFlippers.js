import { PINBALL } from './config.js';

const { flipRise, flipHold, flipFall, flipRest, flipUp, flipLength } = PINBALL;

/** Anima cada flipper (sube de golpe, aguanta y vuelve) y lo dispara solo cuando la bola baja hacia él. */
export function tickFlippers(g, dt) {
  const b = g.custom.ball;
  for (const f of g.custom.flippers) {
    if (f.t >= 0) {
      f.t += dt;
      if (f.t >= flipRise + flipHold + flipFall) f.t = -1;
    } else if (b && b.vy > 0 && Math.hypot(b.x - f.hx, b.y - f.hy) < flipLength + 0.5 && b.y > f.hy - 1.4) {
      f.t = 0;
      g.emit('flip', { side: f.side });
    }
    const t = f.t;
    const k = t < 0 ? 0 : t < flipRise ? t / flipRise : t < flipRise + flipHold ? 1 : 1 - (t - flipRise - flipHold) / flipFall;
    f.a = flipRest + (flipUp - flipRest) * k;
  }
}

/** ¿El flipper está subiendo ahora mismo (golpea)? */
export const flipping = (f) => f.t >= 0 && f.t < flipRise + flipHold * 0.5;
