import { COLORS } from '../../config/colors.js';

/** Dibujo fijo de un tablerito de Mosaico (8×8) con una fila a punto de limpiarse. */
const ART = [
  '........', '..TT....', '..T..OO.', '......O.', 'JJJJ.LLL', 'S..ZZ..L', 'SS.Z.IIII', 'IIIIIIII',
];

export function miniBoardSvg() {
  const cells = [];
  ART.forEach((r, y) => [...r.slice(0, 8)].forEach((ch, x) => {
    const c = COLORS[ch];
    cells.push(c ? `<rect x="${x * 10 + 1}" y="${y * 10 + 1}" width="8" height="8" rx="2" fill="${c[0]}" ${y === 7 ? 'class="glow"' : ''}/>` : `<rect x="${x * 10 + 1.5}" y="${y * 10 + 1.5}" width="7" height="7" rx="2" fill="rgba(255,255,255,.06)"/>`);
  }));
  return `<svg viewBox="0 0 80 80" aria-hidden="true">${cells.join('')}</svg>`;
}
