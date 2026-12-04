import { BARRIOS } from '../../config/barrios.js';
import { seededRandom } from '../../../util/seededRandom.js';
import { signsSvg } from './signsSvg.js';

/**
 * Silueta del barrio: edificios con ventanas que se encienden según el progreso (lit, de 0 a 1).
 * signs: qué locales del barrio están encendidos (sus letreros salen sobre los edificios).
 * Es un SVG fijo (sin capas animadas): barato y seguro en todos los navegadores.
 */
export function skylineSvg(barrio, lit = 0, aspect = 0.4, signs = null) {
  const B = BARRIOS[barrio], rng = seededRandom(barrio * 977 + 5);
  const W = 420, H = Math.round(Math.max(120, W * Math.min(1.4, aspect))), parts = [];
  let x = -4;
  while (x < W) {
    const w = 18 + Math.floor(rng() * 26), h = Math.round(H * (0.28 + rng() * 0.5)), top = H - h;
    parts.push(`<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="#0d0a2a"/>`);
    if (rng() < 0.3) parts.push(`<rect x="${x + w / 2 - 1}" y="${top - 12}" width="2" height="12" fill="#0d0a2a"/><circle cx="${x + w / 2}" cy="${top - 13}" r="1.6" fill="${B.b}"/>`);
    for (let wy = top + 6; wy < H - 6; wy += 9) for (let wx = x + 4; wx < x + w - 5; wx += 7) {
      const on = rng() < lit;
      parts.push(`<rect x="${wx}" y="${wy}" width="3.4" height="4.4" rx=".8" fill="${on ? (rng() < 0.5 ? B.a : B.b) : '#1c1748'}"${on ? ' opacity=".95"' : ''}/>`);
    }
    x += w + 2 + Math.floor(rng() * 6);
  }
  if (signs) parts.push(signsSvg(B, signs, W, H));
  return `<svg class="mz-sky" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="mzsky${barrio}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B.a}" stop-opacity=".05"/><stop offset=".7" stop-color="${B.b}" stop-opacity=".28"/><stop offset="1" stop-color="${B.a}" stop-opacity=".45"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#mzsky${barrio})"/><circle cx="${70 + barrio * 25}" cy="${Math.round(H * 0.16)}" r="13" fill="${B.b}" opacity=".35"/>${parts.join('')}</svg>`;
}
