/** Ajustes de Ranita (en celdas y segundos). */
export const FROG = {
  reach: 4,             // filas que sube la rana de un salto
  side: 3,              // columnas que puede saltar de lado
  hop: 0.42,            // segundos que dura un salto
  rest: 0.22,           // descanso entre saltos
  fallPerRow: 0.07,
  every: 3.4,           // segundos entre piezas flotantes
  everyMin: 1.8,
  everyPerLevel: 0.14,
  sink: 0.6,            // filas por segundo que bajan las piezas flotantes
  sinkPerLevel: 0.05,
  sinkMax: 1.1,
  drift: [0.6, 1.25],   // velocidad de lado (columnas por segundo)
  widths: [2, 2, 3, 3, 4],
  crossPoints: 600,     // por llegar a la orilla × nivel
  hopPoints: 5,         // por salto × nivel
  popPoints: 30,        // por pieza flotante que se deshace × nivel
  danger: 3,            // filas sobre la pila a las que una línea ya puede deshacerla
};

export const sinkSpeed = (level) => Math.min(FROG.sinkMax, FROG.sink + FROG.sinkPerLevel * (level - 1));
export const leafEvery = (level) => Math.max(FROG.everyMin, FROG.every - FROG.everyPerLevel * (level - 1));
