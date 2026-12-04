/**
 * Pasos del tutorial de Mosaico (la primera partida). `until` dice qué jugada lo da por visto:
 * clear (limpiar una línea), place (colocar una pieza) o spin (girar). `max` piezas como mucho
 * en ese paso. `hint`: move (mano que arrastra la mejor pieza), tap (mano que toca la bandeja),
 * goal (resalta el objetivo). `level`: solo en los niveles.
 */
export const TUT_STEPS = [
  { text: 'Arrastra la barra al hueco de la fila de abajo para completarla.', until: 'clear', max: 4, hint: 'move' },
  { text: '¡Fila limpia! Las filas y columnas completas desaparecen, y varias a la vez valen mucho más.', until: 'place', hint: 'move' },
  { text: 'Toca una pieza de la bandeja, sin arrastrarla, para girarla. Hay pocos giros: úsalos bien.', until: 'spin', max: 2, hint: 'tap' },
  { text: 'Arriba tienes el objetivo. Cúmplelo antes de que se acaben las piezas: cuantas más sobren, más estrellas.', until: 'place', hint: 'goal', level: true },
];
