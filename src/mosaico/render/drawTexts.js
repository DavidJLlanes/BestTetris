import { fx } from '../fx/state.js';
import { FX_TIME } from '../fx/updateFx.js';
import { FONT } from '../../config/font.js';

/** Rótulos de las jugadas: entran con un salto, suben y se desvanecen. */
export function drawTexts(ctx) {
  for (const s of fx.texts) {
    if (s.t < 0) continue;
    const k = s.t / FX_TIME.TEXT;
    const pop = k < 0.15 ? 0.6 + (k / 0.15) * 0.55 : k < 0.25 ? 1.15 - ((k - 0.15) / 0.1) * 0.15 : 1;
    const a = k > 0.7 ? 1 - (k - 0.7) / 0.3 : 1;
    ctx.save();
    ctx.translate(s.x, s.y - k * s.size * 1.2); ctx.scale(pop, pop);
    ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `900 ${s.size}px ${FONT}`;
    ctx.lineWidth = s.size * 0.14; ctx.strokeStyle = 'rgba(8, 5, 26, .85)'; ctx.lineJoin = 'round';
    ctx.strokeText(s.text, 0, 0);
    ctx.shadowColor = s.color; ctx.shadowBlur = s.size * 0.5; ctx.fillStyle = '#fff';
    ctx.fillText(s.text, 0, 0);
    if (s.sub) {
      ctx.shadowBlur = 0; ctx.font = `800 ${s.size * 0.48}px ${FONT}`;
      ctx.lineWidth = s.size * 0.1; ctx.strokeText(s.sub, 0, s.size * 0.78);
      ctx.fillStyle = s.color; ctx.fillText(s.sub, 0, s.size * 0.78);
    }
    ctx.restore();
  }
}
