/** Ajustes de Serpiente estelar (en celdas y segundos). */
export const SNAKE = {
  startLen: 4,          // largo al nacer
  maxLen: 44,
  step: 0.26,           // segundos por casilla en el nivel 1
  stepMin: 0.12,
  stepPerLevel: 0.014,
  astros: 2,            // astros a la vez en el tablero
  astroPoints: 20,      // por astro × nivel, más astroPerLen por cada casilla de largo
  astroPerLen: 3,
  growPerLine: 2,       // casillas que crece por cada línea
  linePoints: 2,        // extra por línea × largo × nivel
  respawn: 1.3,         // segundos hasta que nace otra serpiente tras chocar
  colors: ['#9dff5c', '#46e6ff', '#7a8bff', '#ff3fd2'], // de la cabeza a la cola
};

/** Segundos por casilla según el nivel. */
export const stepTime = (g) => Math.max(SNAKE.stepMin, SNAKE.step - SNAKE.stepPerLevel * (g.level - 1));
