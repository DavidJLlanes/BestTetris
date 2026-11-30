/** Ajustes de Pinball (en celdas y segundos). */
export const PINBALL = {
  radius: 0.3,          // radio de la bola
  gravity: 11,          // celdas/s² en el nivel 1
  gravityPerLevel: 0.5,
  gravityMax: 17,
  maxSpeed: 16,
  bounce: 0.65,         // lo que conserva la bola al rebotar
  bumperKick: 8.6,      // un bloque golpeado desde arriba la lanza al menos así de rápido
  pieceKick: 9.5,       // tu pieza también es parachoques, y lanza más alto
  nudge: 3.2,           // desvío lateral al azar en cada golpe desde arriba
  sideKick: 3,          // golpe lateral mínimo
  hitCooldown: 0.2,     // un mismo bloque no puntúa dos veces seguidas en menos de esto
  hitPoints: 10,        // por bloque golpeado × nivel × multiplicador
  flipLength: 2.4,      // largo de cada flipper
  flipThick: 0.14,
  flipRest: 0.52,       // ángulo en reposo (radianes, hacia abajo y hacia el centro)
  flipUp: -0.5,         // ángulo arriba del todo
  flipRise: 0.07, flipHold: 0.12, flipFall: 0.2,
  flipSpeed: 11,        // velocidad con la que sale la bola de un golpe de flipper
  multTime: 8,          // segundos que aguanta el multiplicador tras cada línea
  multStep: 4,           // después baja un punto cada tantos segundos
  multMax: 8,
  relaunch: 1.1,
  drainRowsEvery: 5,    // la bola perdida sube 1 fila, y una más cada tantos niveles
  tableRows: 3,         // filas de parachoques al empezar
  rowColors: ['T', 'I', 'L'],
  trail: 7,
};

/**
 * Desagüe: una franja en el centro, entre los dos flippers. Si la bola cae encima de tu pila ahí,
 * se pierde (salvo que la salve tu pieza). Empieza con 0,8 celdas de ancho y se ensancha con el nivel.
 */
export const drainWidth = (level) => Math.min(2.6, 0.8 + 0.12 * (level - 1));

export const gravityFor = (level) => Math.min(PINBALL.gravityMax, PINBALL.gravity + PINBALL.gravityPerLevel * (level - 1));
