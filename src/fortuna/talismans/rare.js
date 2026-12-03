/**
 * Talismanes raros. Algunos guardan su propio estado (t.v) y crecen: onPlace se llama en cada
 * pieza fijada (con o sin líneas), onRoundStart y onRoundWon al empezar y ganar cada ronda.
 */
export default [
  {
    id: 'escalador', name: 'Escalador', desc: 'Gana +2 mult en cada escalera; vuelve a 0 al fallar', icon: 'ladder', color: '#5cff9d', unlock: 'f-round1',
    onPlace: (t, c) => { t.v = c.play.lines ? (c.play.streak > 0 ? (t.v || 0) + 2 : t.v || 0) : 0; },
    apply: (c, t) => (t.v ? { mult: t.v } : null),
  },
  {
    id: 'constelacion', name: 'Constelación', desc: 'Gana ×0,15 por cada ronda superada', icon: 'constellation', color: '#a98bff', unlock: 'f-guardian',
    onRoundWon: (t) => { t.v = (t.v || 0) + 0.15; },
    apply: (c, t) => (t.v ? { x: 1 + t.v } : null),
  },
  { id: 'avaro', name: 'Avaro', desc: '+1 mult por cada 2 monedas que tengas', icon: 'miser', color: '#ffb13d', apply: (c) => (c.coins >= 2 ? { mult: Math.floor(c.coins / 2) } : null), unlock: 'f-rich' },
  { id: 'asceta', name: 'Asceta', desc: '×2 mult si tu bolsa tiene 22 piezas o menos', icon: 'monk', color: '#e6fbff', apply: (c) => (c.deckSize <= 22 ? { x: 2 } : null), unlock: 'f-trim' },
  { id: 'aliento', name: 'Último aliento', desc: '×3 mult en las 4 últimas piezas de la ronda', icon: 'breath', color: '#ff5f6d', apply: (c) => (c.left <= 3 ? { x: 3 } : null) },
  { id: 'arcoiris', name: 'Arcoíris', desc: '×3 mult si en las líneas hay bloques de los 7 colores', icon: 'rainbow', color: '#ff9d4f', apply: (c) => (new Set(c.play.cells.map((x) => x.t)).size >= 7 ? { x: 3 } : null) },
  { id: 'vidriera', name: 'Vidriera', desc: 'Líneas de color: ×2 más', icon: 'window', color: '#46e6ff', apply: (c) => (c.play.color ? { x: 2 } : null), unlock: 'f-color' },
  { id: 'peonza', name: 'Peonza', desc: 'Giro final: ×2 más', icon: 'top', color: '#ff5fdc', apply: (c) => (c.play.spin ? { x: 2 } : null), unlock: 'f-spin' },
  { id: 'joyero', name: 'Joyero', desc: '+5 mult por cada pieza mejorada en la jugada', icon: 'jewel', color: '#ffd34f', apply: (c) => (c.play.modded ? { mult: 5 * c.play.modded } : null), unlock: 'f-mods' },
  { id: 'alcancia', name: 'Alcancía', desc: '+3 monedas al ganar cada ronda', icon: 'safe', color: '#ffb13d', onRoundWon: (t, run) => { run.bonusCoins = (run.bonusCoins || 0) + 3; }, apply: () => null },
  { id: 'coleccionista', name: 'Coleccionista', desc: '+3 mult por cada talismán que tengas', icon: 'collector', color: '#a98bff', apply: (c) => ({ mult: 3 * c.talismans }), unlock: 'f-full' },
  {
    id: 'primero', name: 'Primer golpe', desc: '×2 mult en la primera jugada de cada ronda', icon: 'first', color: '#5c8bff',
    apply: (c) => (c.play.nth === 0 ? { x: 2 } : null),
  },
].map((t) => ({ ...t, rarity: 2 }));
