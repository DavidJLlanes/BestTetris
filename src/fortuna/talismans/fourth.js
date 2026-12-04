/** Talismanes de la cuarta hornada: los que premian las encrucijadas que cruzas tras cada guardián. */
export default [
  { id: 'peregrino', rarity: 1, name: 'Peregrino', desc: '+4 mult por cada encrucijada que hayas cruzado', icon: 'peak', color: '#ffb13d', apply: (c) => (c.crossings ? { mult: 4 * c.crossings } : null) },
  { id: 'cartografo', rarity: 2, name: 'Cartógrafo', desc: '×0,2 más por cada encrucijada que hayas cruzado', icon: 'constellation', color: '#46e6ff', apply: (c) => (c.crossings ? { x: 1 + 0.2 * c.crossings } : null), unlock: 'f-event' },
  { id: 'herradura', rarity: 2, name: 'Herradura', desc: 'Las apuestas de las encrucijadas siempre te salen bien', icon: 'anchor', color: '#5cff9d', apply: () => null, unlock: 'f-gamble' },
];
