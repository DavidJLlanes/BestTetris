import { CARD_W, FONT } from '../cardSize.js';
import { TIERS } from '../../achievements/tiers.js';
import { trophyArtUrl } from '../../ui/trophyArtUrl.js';

/** Medallero: un círculo por nivel de trofeo con cuántos se han conseguido. */
export async function drawCardTrophies(ctx, counts, y) {
  const tiers = Object.entries(TIERS);
  const icons = await Promise.all(['first-line', 'prism-x4', 'prism-x10', 'lines-10000'].map((id) => {
    const image = new Image();
    image.src = trophyArtUrl(id);
    return image.decode().then(() => image).catch(() => null);
  }));
  const step = (CARD_W - 120) / tiers.length;
  ctx.textAlign = 'center';
  tiers.forEach(([id, tier], i) => {
    const cx = 60 + step * i + step / 2, cy = y + 70;
    if (icons[i]) ctx.drawImage(icons[i], cx - 62, cy - 62, 124, 124);
    ctx.fillStyle = '#120c33'; ctx.font = `900 48px ${FONT}`;
    ctx.fillText(String(counts[id] || 0), cx, cy + 17);
    ctx.fillStyle = '#ecebff'; ctx.font = `700 26px ${FONT}`;
    ctx.fillText(tier.name, cx, cy + 112);
  });
}
