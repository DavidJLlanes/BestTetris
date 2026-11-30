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
  astroLife: 16,        // segundos que brilla un astro antes de apagarse y caer como roca (nivel 1)
  astroLifeMin: 8,
  astroLifePerLevel: 0.5,
  colors: ['#9dff5c', '#46e6ff', '#7a8bff', '#ff3fd2'], // de la cabeza a la cola
};

/** Segundos que dura un astro según el nivel: si la serpiente no llega a tiempo, cae como roca. */
export const astroLife = (level) => Math.max(SNAKE.astroLifeMin, SNAKE.astroLife - SNAKE.astroLifePerLevel * (level - 1));

/** Segundos por casilla según el nivel. */
export const stepTime = (g) => Math.max(SNAKE.stepMin, SNAKE.step - SNAKE.stepPerLevel * (g.level - 1));
