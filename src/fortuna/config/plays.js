/**
 * Jugadas de Fortuna: lo que haces al limpiar líneas. Cada una da puntos y multiplicador, y los
 * prismas de la tienda las suben de nivel (up = lo que suma cada nivel por encima del primero).
 */
export const LINE_PLAYS = {
  simple: { name: 'Simple', pts: 20, mult: 2, up: { pts: 15, mult: 1 } },
  doble: { name: 'Doble', pts: 50, mult: 3, up: { pts: 25, mult: 1 } },
  triple: { name: 'Triple', pts: 90, mult: 5, up: { pts: 35, mult: 2 } },
  cuadruple: { name: 'Cuádruple', pts: 160, mult: 8, up: { pts: 50, mult: 3 } },
};

/** Orden de las jugadas por líneas: 1 línea es simple, 4 o más, cuádruple. */
export const BY_LINES = ['simple', 'doble', 'triple', 'cuadruple'];

/**
 * Jugadas extra que se suman a la de líneas y se multiplican entre sí. x = multiplicador (×),
 * pts = puntos. La escalera crece con cada jugada seguida (por paso).
 */
export const EXTRA_PLAYS = {
  color: { name: 'Línea de color', short: 'de color', pts: 40, x: 2, up: { pts: 20, x: 0.5 }, desc: 'Una línea entera del mismo color' },
  giro: { name: 'Giro final', short: 'Giro final', pts: 30, x: 1.5, up: { pts: 15, x: 0.25 }, desc: 'Encajar la pieza girándola en el último momento' },
  escalera: { name: 'Escalera', short: 'Escalera', pts: 10, x: 0.25, up: { pts: 5, x: 0.1 }, perStep: true, desc: 'Limpiar líneas en piezas seguidas, sin fallar' },
  limpio: { name: 'Tablero limpio', short: 'Tablero limpio', pts: 100, x: 3, up: { pts: 50, x: 1 }, desc: 'Dejar el tablero vacío' },
};

export const ALL_PLAYS = [...BY_LINES, ...Object.keys(EXTRA_PLAYS)];

/** Puntos que suma cada bloque limpiado. */
export const BLOCK_PTS = 5;
