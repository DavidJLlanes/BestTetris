import { formatNumber } from '../../../util/formatNumber.js';
import { bolsaById } from '../../config/bolsas.js';
import { desafioById } from '../../config/desafios.js';
import { talismanById } from '../../talismans/index.js';
import { iconImage } from './iconImage.js';

const W = 1080, H = 1350, F = '"Inter BT", system-ui, sans-serif';

/** Rectángulo redondeado relleno (y con borde si se pide). */
function box(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

function text(ctx, s, x, y, size, color, weight = 700, align = 'left') {
  ctx.font = `${weight} ${size}px ${F}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(s, x, y);
}

/** Tarjeta para compartir el final de una partida de Fortuna: resultado, marcas, talismanes y código de reto. */
export async function fortunaCard(run, { won, code }) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d'), s = run.stats;
  const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1d0f45'); bg.addColorStop(1, '#07041a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, 330, 40, W / 2, 330, 560); glow.addColorStop(0, won ? 'rgba(255,190,80,.35)' : 'rgba(199,125,255,.3)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  text(ctx, 'BESTTRIS · FORTUNA', W / 2, 110, 34, '#9fefff', 800, 'center');
  const ch = run.challenge && desafioById(run.challenge), b = bolsaById(run.bolsaId);
  const what = run.daily ? `Fortuna del día · ${b.name} · Riesgo ${run.risk}` : ch ? `Desafío: ${ch.name}` : `Bolsa ${b.name} · Riesgo ${run.risk}`;
  text(ctx, won ? '¡Fortuna completa!' : `Sala ${run.sala}`, W / 2, 260, 112, won ? '#ffe08a' : '#ffffff', 900, 'center');
  text(ctx, won && run.sala > 8 ? `Hasta la sala ${run.sala} · ${what}` : what, W / 2, 330, 36, '#cfc6ff', 600, 'center');
  const stats = [['Mejor jugada', formatNumber(s.bestPlay || 0)], ['Rondas', s.rounds], ['Guardianes', s.bosses], ['Monedas', s.coins]];
  stats.forEach(([k, v], i) => {
    const x = 70 + (i % 2) * 480, y = 400 + Math.floor(i / 2) * 170;
    box(ctx, x, y, 460, 150, 28, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.12)');
    text(ctx, k.toUpperCase(), x + 30, y + 52, 26, '#a79fd0', 700);
    text(ctx, String(v), x + 30, y + 118, 58, '#ffe08a', 900);
  });
  if (s.bestName) text(ctx, s.bestName, W / 2, 790, 32, '#ffd9a0', 600, 'center');
  const tal = run.talismans.slice(0, 6).map((t) => talismanById(t.id)).filter(Boolean);
  const imgs = await Promise.all(tal.map((t) => iconImage(t.icon, t.color)));
  tal.forEach((t, i) => {
    const x = 70 + (i % 2) * 480, y = 830 + Math.floor(i / 2) * 104;
    box(ctx, x, y, 460, 88, 24, 'rgba(255,255,255,.05)', t.color + '88');
    if (imgs[i]) ctx.drawImage(imgs[i], x + 18, y + 16, 56, 56);
    text(ctx, t.name, x + 92, y + 56, 32, '#ffffff', 700);
  });
  if (code) text(ctx, `Código para retarte: ${code}`, W / 2, H - 92, 34, '#9fefff', 700, 'center');
  text(ctx, '¿Me superas en BestTris?', W / 2, H - 42, 28, '#a79fd0', 600, 'center');
  return c;
}
