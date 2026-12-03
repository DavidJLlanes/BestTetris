/** Talismanes legendarios: pocos, caros y capaces de cambiar una partida. */
export default [
  { id: 'corona', name: 'Corona', desc: '×2 mult en todas las jugadas', icon: 'crown', color: '#ffd34f', apply: () => ({ x: 2 }), unlock: 'f-sala5' },
  { id: 'eco', name: 'Eco', desc: 'Las piezas mejoradas se activan dos veces', icon: 'echo', color: '#9fe8ff', echo: true, apply: () => null, unlock: 'f-mods' },
  { id: 'midas', name: 'Midas', desc: 'Cada pieza de oro limpiada da además ×1,5 mult', icon: 'midas', color: '#ffd34f', apply: (c) => { const n = c.play.mods.filter((m) => m === 'oro').length; return n ? { x: 1.5 ** n } : null; }, unlock: 'f-rich' },
  { id: 'vidriero', name: 'Vidriero', desc: 'El cristal no se rompe nunca', icon: 'glass', color: '#bff3ff', unbreakable: true, apply: () => null, unlock: 'f-color' },
  {
    id: 'cometa', name: 'Cometa', desc: 'Cada jugada de la ronda da ×0,25 más que la anterior', icon: 'comet', color: '#ff9d4f', unlock: 'f-win',
    onRoundStart: (t) => { t.v = 0; },
    apply: (c, t) => { const v = t.v || 0; t.v = v + 1; return v ? { x: 1 + 0.25 * v } : null; },
  },
  { id: 'singularidad', name: 'Singularidad', desc: '+2 mult por cada nivel de tus jugadas', icon: 'singularity', color: '#6c5cff', apply: (c) => ({ mult: 2 * c.levels }), unlock: 'f-sala3' },
].map((t) => ({ ...t, rarity: 3 }));
