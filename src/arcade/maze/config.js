/** Ajustes de Laberinto (en celdas y segundos). */
export const MAZE = {
  step: 0.34,           // segundos por paso del explorador en el nivel 1
  stepMin: 0.2,
  stepPerLevel: 0.012,
  lives: 3,
  mazeRows: 5,          // filas del laberinto inicial (al fondo; con 7 los novatos se ahogaban en un minuto)
  gaps: 2,              // tramos rotos del primer camino
  sealedMove: 3,        // segundos con la salida encerrada antes de abrirla en otro sitio
  exitAbove: [3, 6],    // las salidas siguientes flotan entre estas filas por encima de la pila
  ghostFirst: 12,       // segundos hasta el primer fantasma
  ghostEvery: 10,       // y entre fantasmas (baja con cada salida)
  ghostEveryMin: 3.5,
  ghostSpeed: 0.6,      // celdas por segundo
  ghostPerGate: 0.1,
  ghostSpeedMax: 1.6,
  hitInvuln: 1.8,       // segundos de respiro tras un golpe
  gatePoints: 600,      // por salida × nivel
  ghostPoints: 60,      // por fantasma disuelto × nivel
};

/** Segundos por paso según el nivel. */
export const mazeStep = (g) => Math.max(MAZE.stepMin, MAZE.step - MAZE.stepPerLevel * (g.level - 1));

/** Fantasmas a la vez según las salidas encontradas. */
export const maxGhosts = (gates) => Math.min(4, 1 + Math.ceil(gates / 2));
