import { runRandom } from '../run/runRandom.js';

/**
 * Talismanes raros de la segunda hornada: los que juegan con el orden (copian o repiten al
 * vecino), los que crecen toda la partida y los que arriesgan.
 */
export default [
  { id: 'espejo', name: 'Espejo', desc: 'Copia el efecto del talismán de su derecha', icon: 'window', color: '#bff3ff', copy: 'right', apply: () => null, unlock: 'f-pack' },
  { id: 'resonancia', name: 'Resonancia', desc: 'El talismán de su izquierda se activa dos veces', icon: 'echo', color: '#ff5fdc', retrigger: true, apply: () => null, unlock: 'f-runas6' },
  {
    id: 'alud', name: 'Alud', desc: 'Gana +1 mult por cada línea que limpies (toda la partida)', icon: 'peak', color: '#e6fbff',
    onPlace: (t, c) => { t.v = (t.v || 0) + (c.play.lines || 0); },
    apply: (c, t) => (t.v ? { mult: t.v } : null),
  },
  { id: 'runologo', name: 'Runólogo', desc: '+3 mult por cada runa usada en la partida', icon: 'moon', color: '#a98bff', apply: (c) => (c.runas ? { mult: 3 * c.runas } : null), unlock: 'f-runa' },
  { id: 'tetra', name: 'Tetra', desc: 'Cuádruples: ×3 mult', icon: 'tower', color: '#46e6ff', apply: (c) => (c.play.kind === 'cuadruple' ? { x: 3 } : null), unlock: 'f-sala3' },
  { id: 'vitrina', name: 'Vitrina', desc: '+2 mult por cada pieza mejorada de tu bolsa', icon: 'jewel', color: '#ffd34f', apply: (c) => (c.modsInDeck ? { mult: 2 * c.modsInDeck } : null), unlock: 'f-mods' },
  { id: 'temerario', name: 'Temerario', desc: '×2 mult, pero tienes 3 piezas menos en cada ronda', icon: 'bolt', color: '#ff5f6d', fewer: 3, apply: () => ({ x: 2 }) },
  {
    id: 'copa', name: 'Copa de cristal', desc: '×3 mult; al ganar cada ronda, 1 de cada 5 veces se rompe', icon: 'glass', color: '#bff3ff',
    onRoundWon: (t, run) => { if (runRandom(run) < 0.2) t.dead = true; },
    apply: () => ({ x: 3 }), unlock: 'f-color',
  },
].map((t) => ({ ...t, rarity: 2 }));
