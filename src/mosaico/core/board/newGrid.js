/** Tablero vacío: size×size casillas; 0 = libre, si no, el color del bloque ('I', 'O'…). */
export const newGrid = (size) => Array.from({ length: size * size }, () => 0);
