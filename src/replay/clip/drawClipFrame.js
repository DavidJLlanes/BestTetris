import { FONT } from '../../config/font.js';
import { formatNumber } from '../../util/formatNumber.js';

/**
 * Un fotograma del clip: el tablero tal cual se ve (con sus efectos) sobre un fondo oscuro
 * y una franja abajo con el nombre del juego, el modo y los puntos.
 */
export function drawClipFrame(ctx, board, { title, score }) {
  const W = ctx.canvas.width, H = ctx.canvas.height, band = Math.round(W * 0.14), pad = Math.round(W * 0.04);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#171230'); bg.addColorStop(1, '#07060f');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const bh = H - band - pad * 2, bw = Math.min(W - pad * 2, bh * board.width / board.height);
  ctx.drawImage(board, (W - bw) / 2, pad, bw, bh);
  const y = H - band / 2;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff'; ctx.font = `800 ${Math.round(band * 0.34)}px ${FONT}`; ctx.textAlign = 'left';
  ctx.fillText('BestTris', pad, y - band * 0.12);
  ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.font = `600 ${Math.round(band * 0.2)}px ${FONT}`;
  ctx.fillText(title, pad, y + band * 0.22);
  ctx.textAlign = 'right'; ctx.fillStyle = '#ffd34f'; ctx.font = `800 ${Math.round(band * 0.38)}px ${FONT}`;
  ctx.fillText(formatNumber(score), W - pad, y);
}
