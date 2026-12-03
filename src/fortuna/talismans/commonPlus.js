/**
 * Talismanes comunes de la segunda hornada: colores que faltaban, descartes, economía y jugadas.
 * Los pasivos (apply null) los leen la tienda y las recompensas (ver talismans/passive.js).
 */
const colorCount = (ctx, type) => ctx.play.cells.filter((c) => c.t === type).length;
const perBlock = (type) => (c) => { const n = colorCount(c, type); return n ? { mult: 2 * n } : null; };

export default [
  { id: 'jade', name: 'Jade', desc: '+2 mult por cada bloque verde limpiado', icon: 'clover', color: '#5cff9d', apply: perBlock('S') },
  { id: 'cobalto', name: 'Cobalto', desc: '+2 mult por cada bloque azul limpiado', icon: 'gem', color: '#5c8bff', apply: perBlock('J') },
  { id: 'ambar', name: 'Ámbar', desc: '+2 mult por cada bloque naranja limpiado', icon: 'flame', color: '#ff9d4f', apply: perBlock('L') },
  { id: 'hielo', name: 'Hielo', desc: '+2 mult por cada bloque celeste limpiado', icon: 'glass', color: '#46e6ff', apply: perBlock('I') },
  { id: 'papelera', name: 'Papelera', desc: '+3 mult por cada descarte que te quede', icon: 'rubble', color: '#ff8fa3', apply: (c) => (c.discardsLeft ? { mult: 3 * c.discardsLeft } : null) },
  { id: 'reciclaje', name: 'Reciclaje', desc: '+25 puntos por cada pieza descartada en la ronda', icon: 'spin', color: '#5cff9d', apply: (c) => (c.discarded ? { pts: 25 * c.discarded } : null), unlock: 'f-steady' },
  { id: 'banquero', name: 'Banquero', desc: 'Pasivo: +2 al tope de intereses', icon: 'safe', color: '#ffb13d', passive: true, apply: () => null },
  { id: 'regateo', name: 'Regateo', desc: 'Pasivo: cambiar el escaparate cuesta 1 menos', icon: 'coin', color: '#ffd34f', passive: true, apply: () => null },
  { id: 'pareja', name: 'Pareja', desc: 'Dobles: ×1,5 mult', icon: 'twins', color: '#9fe8ff', apply: (c) => (c.play.kind === 'doble' ? { x: 1.5 } : null) },
  { id: 'tejedor', name: 'Tejedor', desc: '+12 mult si la jugada es parte de una escalera', icon: 'ladder', color: '#c07bff', apply: (c) => (c.play.streak > 0 ? { mult: 12 } : null) },
].map((t) => ({ ...t, rarity: 1 }));
