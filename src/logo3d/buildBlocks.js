import { GLYPHS, WORD, ROWS } from './font.js';
import { COLORS } from '../config/colors.js';

const TYPES = ['I', 'J', 'T', 'Z', 'L', 'O', 'S']; // los colores de las piezas, como un espectro
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Color del espectro en k (0..1) a lo largo del nombre, mezclando los colores de las piezas. */
function spectrum(k) {
  const f = k * (TYPES.length - 1), i = Math.min(TYPES.length - 2, Math.floor(f)), u = f - i;
  const a = hex(COLORS[TYPES[i]][0]), b = hex(COLORS[TYPES[i + 1]][0]);
  return a.map((c, j) => Math.round(c + (b[j] - c) * u));
}

/**
 * Bloques del logotipo, centrados en el origen (unidades = un bloque). Cada uno guarda su letra,
 * su color y un desplazamiento con muelle (para apartarlo al tocar). El punto de la «i» es el
 * prisma: un bloque de cristal blanco que el dibujo trata aparte.
 */
export function buildBlocks() {
  const blocks = [];
  let col = 0;
  const cols = [...WORD].reduce((n, ch) => n + GLYPHS[ch][0].length + 1, -1);
  [...WORD].forEach((ch, letter) => {
    const g = GLYPHS[ch];
    g.forEach((row, y) => [...row].forEach((v, x) => {
      if (v === '.') return;
      const prism = v === 'p';
      const hx = col + x + (prism ? 0.5 : 0) - (cols - 1) / 2, hy = y - (ROWS - 1) / 2;
      blocks.push({ hx, hy, hz: 0, letter, prism, rgb: prism ? [236, 240, 255] : spectrum((col + x) / (cols - 1)), d: [0, 0, 0], v: [0, 0, 0], dir: null });
    }));
    col += g[0].length + 1;
  });
  return { blocks, cols, rows: ROWS, letters: WORD.length };
}
