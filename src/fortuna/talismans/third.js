/**
 * Talismanes de la tercera hornada: los que miran la pieza que haces, tu colección (talismanes,
 * ediciones, reliquias, niveles) y los que premian el principio o el final de la ronda.
 */
const types = (c) => new Set(c.play.cells.map((x) => x.t).filter((t) => t !== 'G')).size; // colores en las líneas

export default [
  { id: 'cuarzo', rarity: 1, name: 'Cuarzo', desc: '+2 mult por cada talismán que lleves', icon: 'gem', color: '#f2d6ff', apply: (c) => ({ mult: 2 * c.talismans }) },
  { id: 'abaco', rarity: 1, name: 'Ábaco', desc: '+10 puntos por cada nivel de tus jugadas', icon: 'column', color: '#ffb13d', apply: (c) => ({ pts: 10 * c.levels }) },
  { id: 'tripode', rarity: 1, name: 'Trípode', desc: 'Si la jugada la hace una T: +10 mult', icon: 'trident', color: '#c07bff', apply: (c) => (c.play.piece === 'T' ? { mult: 10 } : null) },
  { id: 'barra', rarity: 1, name: 'Barra', desc: 'Si la jugada la hace una barra: +60 puntos', icon: 'one', color: '#46e6ff', apply: (c) => (c.play.piece === 'I' ? { pts: 60 } : null) },
  { id: 'cubo', rarity: 1, name: 'Cubo', desc: 'Si la jugada la hace un cuadrado: +8 mult', icon: 'window', color: '#ffd34f', apply: (c) => (c.play.piece === 'O' ? { mult: 8 } : null) },
  { id: 'zigzag', rarity: 1, name: 'Zigzag', desc: 'Si la jugada la hace una S o una Z: +9 mult', icon: 'bolt', color: '#5cff9d', apply: (c) => (c.play.piece === 'S' || c.play.piece === 'Z' ? { mult: 9 } : null) },
  { id: 'ganzua', rarity: 1, name: 'Ganzúa', desc: '+2 monedas en la primera jugada de cada ronda', icon: 'lock', color: '#a7a3b8', apply: (c) => (c.play.nth === 0 ? { coins: 2 } : null) },
  { id: 'brujula', rarity: 1, name: 'Brújula', desc: '+5 mult por cada pieza que hayas descartado en la ronda', icon: 'top', color: '#ff9d4f', apply: (c) => (c.discarded ? { mult: 5 * c.discarded } : null) },
  { id: 'caleido', rarity: 2, name: 'Caleidoscopio', desc: '×1,25 por cada color distinto en las líneas', icon: 'rainbow', color: '#ff5fdc', apply: (c) => ({ x: 1 + 0.25 * Math.max(0, types(c) - 1) }) },
  { id: 'lacre', rarity: 2, name: 'Lacre', desc: '+8 mult por cada pieza sellada de la jugada', icon: 'safe', color: '#ff4f6a', apply: (c) => { const n = c.play.modCards.filter((m) => m.seal).length; return n ? { mult: 8 * n } : null; }, unlock: 'f-seal' },
  { id: 'cohete', rarity: 2, name: 'Cohete', desc: '×2 en la primera jugada de cada ronda', icon: 'comet', color: '#ff9d4f', apply: (c) => (c.play.nth === 0 ? { x: 2 } : null) },
  { id: 'goteo', rarity: 2, name: 'Goteo', desc: '+3 mult por cada jugada que llevas en la ronda', icon: 'breath', color: '#9fe8ff', apply: (c) => ({ mult: 3 * (c.play.nth + 1) }) },
  { id: 'avaricia', rarity: 2, name: 'Avaricia', desc: '+1 mult por cada moneda que tengas (hasta 40)', icon: 'miser', color: '#ffd34f', apply: (c) => (c.coins > 0 ? { mult: Math.min(40, c.coins) } : null) },
  {
    id: 'herrero', rarity: 2, name: 'Herrero', desc: 'Gana ×0,1 cada vez que limpias una pieza mejorada (toda la partida)', icon: 'hammer', color: '#ff7a5c', unlock: 'f-mods',
    onPlace: (t, c) => { t.v = Math.round(((t.v || 0) + 0.1 * (c.play.modded || 0)) * 10) / 10; },
    apply: (c, t) => (t.v ? { x: 1 + t.v } : null),
  },
  { id: 'eclipse', rarity: 2, name: 'Eclipse', desc: '×1,5 por cada talismán con edición que lleves', icon: 'moon', color: '#6c5cff', apply: (c) => (c.editions ? { x: 1.5 ** c.editions } : null), unlock: 'f-edition' },
  { id: 'cuerno', rarity: 3, name: 'Cuerno de la abundancia', desc: '×1,5 por cada reliquia que tengas', icon: 'crown', color: '#ffb13d', apply: (c) => (c.relics ? { x: 1.5 ** c.relics } : null), unlock: 'f-relic4' },
  { id: 'aurora', rarity: 3, name: 'Aurora', desc: 'Líneas de color: ×3 mult y +2 monedas', icon: 'sun', color: '#46e6ff', apply: (c) => (c.play.color ? { x: 3, coins: 2 } : null), unlock: 'f-coll25' },
  { id: 'maestro', rarity: 3, name: 'Gran maestro', desc: '×1,2 por cada nivel que haya subido la jugada que haces', icon: 'constellation', color: '#f4d6ff', apply: (c) => (c.level > 1 ? { x: 1.2 ** (c.level - 1) } : null), unlock: 'f-guards' },
];
