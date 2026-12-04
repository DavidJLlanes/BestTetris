import { VENUES } from '../../config/venues.js';

/**
 * Letreros de los cinco locales del barrio sobre la silueta: apagados son un marco oscuro; encendidos,
 * neón del color del barrio con su halo.
 */
export function signsSvg(B, signs, W, H) {
  const s = Math.max(22, Math.min(34, H * 0.16)), y = H - s * 1.9;
  return VENUES.map((v, k) => {
    const x = W * (0.1 + k * 0.2) - s / 2, on = signs[k], c = k % 2 ? B.b : B.a;
    const glow = on ? `<rect x="${x - 4}" y="${y - 4}" width="${s + 8}" height="${s + 8}" rx="${s * 0.3}" fill="${c}" opacity=".22"/>` : '';
    return `${glow}<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.24}" fill="#0d0a2a" stroke="${on ? c : '#3a3370'}" stroke-width="${on ? 2 : 1.2}"/><g transform="translate(${x + s * 0.18} ${y + s * 0.18}) scale(${(s * 0.64) / 24})" fill="none" stroke="${on ? '#fff' : '#3a3370'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${v.icon}</g>`;
  }).join('');
}
