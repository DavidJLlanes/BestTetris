/** Efectos de Mosaico en marcha: todos en coordenadas de casilla del tablero salvo las partículas (píxeles CSS). */
export const fx = {
  pops: new Map(),   // casilla → tiempo desde que se colocó (rebote al posarse)
  vanish: [],        // casillas que se deshacen: { i, color, delay, t }
  bands: [],         // haces de luz sobre filas y columnas limpiadas: { row, k, color, t }
  parts: [],         // chispas: { x, y, vx, vy, life, max, color, s }
  texts: [],         // rótulos flotantes: { text, x, y, t, size, color, sub }
  shake: 0,          // temblor del tablero (decae solo)
  back: null,        // pieza que vuelve a la bandeja: { piece, slot, x, y, t }
  glow: 0,           // brillo del marco tras una gran jugada
  spin: null,        // pieza de la bandeja que acaba de girar: { slot, t }
};
