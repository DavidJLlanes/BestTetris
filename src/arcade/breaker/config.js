/** Ajustes de Rompemuros (en celdas y segundos). */
export const BREAKER = {
  radius: 0.3,          // radio de la bola
  baseSpeed: 6.2,       // celdas por segundo en el nivel 1
  speedPerLevel: 0.45,
  maxSpeed: 12.5,
  minVertical: 0.32,    // fracción mínima de velocidad vertical (nunca se queda rebotando en horizontal)
  brickPoints: 15,      // por bloque roto, por nivel
  paddlePoints: 10,     // por devolver la bola con la pieza, por nivel
  relaunch: 0.9,        // segundos hasta sacar bola nueva
  wallRows: 8,          // filas de muro al empezar
  rowColors: ['Z', 'L', 'O', 'S', 'I', 'J', 'T', 'Z'], // arcoíris de arriba abajo
  trail: 9,             // posiciones que guarda la estela
};
