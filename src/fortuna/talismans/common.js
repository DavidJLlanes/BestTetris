/**
 * Talismanes comunes. apply(ctx) devuelve el efecto en esta jugada ({ pts, mult, x, coins }) o null.
 * ctx: ver score/playContext.js. Están abiertos desde el principio salvo que lleven unlock.
 */
const colorCount = (ctx, type) => ctx.play.cells.filter((c) => c.t === type).length;

export default [
  { id: 'rubi', name: 'Rubí', desc: '+4 mult', icon: 'gem', color: '#ff5c7a', apply: () => ({ mult: 4 }) },
  { id: 'zafiro', name: 'Zafiro', desc: '+40 puntos', icon: 'gem', color: '#5c8bff', apply: () => ({ pts: 40 }) },
  { id: 'lupa', name: 'Lupa', desc: 'Simples: +8 mult', icon: 'lens', color: '#9fe8ff', apply: (c) => (c.play.kind === 'simple' ? { mult: 8 } : null) },
  { id: 'gemelos', name: 'Gemelos', desc: 'Dobles: +12 mult', icon: 'twins', color: '#5cff9d', apply: (c) => (c.play.kind === 'doble' ? { mult: 12 } : null) },
  { id: 'trebol', name: 'Trébol', desc: 'Triples: +18 mult', icon: 'clover', color: '#2fe08a', apply: (c) => (c.play.kind === 'triple' ? { mult: 18 } : null) },
  { id: 'torre', name: 'Torre', desc: 'Cuádruples: +100 puntos y +10 mult', icon: 'tower', color: '#46e6ff', apply: (c) => (c.play.kind === 'cuadruple' ? { pts: 100, mult: 10 } : null) },
  { id: 'hucha', name: 'Hucha', desc: '+1 moneda en cada doble o más', icon: 'piggy', color: '#ffb13d', apply: (c) => (c.play.lines >= 2 ? { coins: 1 } : null) },
  { id: 'reloj', name: 'Reloj de arena', desc: '+1 mult por cada 2 piezas que te queden', icon: 'hourglass', color: '#ffd34f', apply: (c) => (c.left >= 2 ? { mult: Math.floor(c.left / 2) } : null) },
  { id: 'ancla', name: 'Ancla', desc: '×1,5 mult si la pila queda por debajo de 5 filas', icon: 'anchor', color: '#5c8bff', apply: (c) => (c.play.heightAfter < 5 ? { x: 1.5 } : null) },
  { id: 'vertigo', name: 'Vértigo', desc: '+15 mult si la pila pasaba de 12 filas', icon: 'peak', color: '#ff5f6d', apply: (c) => (c.play.heightBefore > 12 ? { mult: 15 } : null) },
  { id: 'martillo', name: 'Martillo', desc: '+30 puntos si soltaste la pieza de golpe', icon: 'hammer', color: '#ff9d4f', apply: (c) => (c.play.hard ? { pts: 30 } : null) },
  { id: 'pluma', name: 'Pluma', desc: '+6 mult si la pieza bajó sin soltarla de golpe', icon: 'feather', color: '#e6fbff', apply: (c) => (!c.play.hard ? { mult: 6 } : null) },
  { id: 'bolsillo', name: 'Bolsillo', desc: '×1,5 mult si la pieza salió de la reserva', icon: 'pocket', color: '#c07bff', apply: (c) => (c.play.fromHold ? { x: 1.5 } : null) },
  { id: 'brasa', name: 'Brasa', desc: '+2 mult por cada bloque rojo limpiado', icon: 'flame', color: '#ff5c7a', apply: (c) => { const n = colorCount(c, 'Z'); return n ? { mult: 2 * n } : null; } },
  { id: 'sol', name: 'Sol', desc: '+2 mult por cada bloque amarillo limpiado', icon: 'sun', color: '#ffd34f', apply: (c) => { const n = colorCount(c, 'O'); return n ? { mult: 2 * n } : null; } },
  { id: 'amatista', name: 'Amatista', desc: '+2 mult por cada bloque violeta limpiado', icon: 'gem', color: '#c07bff', apply: (c) => { const n = colorCount(c, 'T'); return n ? { mult: 2 * n } : null; } },
  { id: 'tridente', name: 'Tridente', desc: '+10 mult si la jugada la hizo una T', icon: 'trident', color: '#c07bff', apply: (c) => (c.play.piece === 'T' ? { mult: 10 } : null), unlock: 'f-spin' },
  { id: 'columna', name: 'Columna', desc: '+60 puntos si la jugada la hizo una barra', icon: 'column', color: '#46e6ff', apply: (c) => (c.play.piece === 'I' ? { pts: 60 } : null), unlock: 'f-round1' },
].map((t) => ({ ...t, rarity: 1 }));
