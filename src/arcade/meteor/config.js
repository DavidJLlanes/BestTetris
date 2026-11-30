/** Ajustes de Lluvia de meteoritos (en celdas y segundos). */
export const METEOR = {
  radius: 0.4,          // radio de cada roca
  fall: 1.05,           // filas por segundo en el nivel 1
  fallPerLevel: 0.18,
  fallMax: 3.6,
  every: 4.0,           // segundos entre meteoritos en el nivel 1
  everyPerLevel: 0.22,
  everyMin: 1.35,
  drift: 0.45,          // deriva lateral máxima (columnas por segundo)
  reload: 0.42,         // segundos entre disparos del cañón
  follow: 14,           // lo rápido que el cañón sigue a la pieza
  shotPoints: 60,       // por meteorito derribado × nivel
  salvoPoints: 40,      // por meteorito barrido con una línea × nivel
  beamLife: 0.18,       // lo que dura el rayo en pantalla
  trail: 8,             // posiciones de la estela
};

/** Velocidad de caída y ritmo de aparición según el nivel. */
export const fallSpeed = (level) => Math.min(METEOR.fallMax, METEOR.fall + METEOR.fallPerLevel * (level - 1));
export const spawnEvery = (level) => Math.max(METEOR.everyMin, METEOR.every - METEOR.everyPerLevel * (level - 1));
