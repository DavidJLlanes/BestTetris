/** Purista: sin reserva, sin fantasma y solo una pieza siguiente. 150 líneas. */
export default {
  id: 'purist',
  order: 8,
  name: 'Purista',
  description: 'Sin ayudas, 150 líneas',
  icon: '◇',
  record: 'score',
  clip: true, // se puede guardar la jugada en vídeo
  rules: { hold: false, ghost: false, previews: 1, goalLines: 150 },
};
