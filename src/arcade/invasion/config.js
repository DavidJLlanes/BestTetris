/** Ajustes de Invasión (en celdas y segundos). */
export const INVASION = {
  cols: 5, gapX: 1.7, gapY: 1.35,  // formación de la flota
  size: 0.8,                        // tamaño de un dron
  startY: 2.3,                      // fila donde aparece cada oleada
  speed: 0.85, speedPerWave: 0.15,   // avance lateral (celdas/s)
  stepDown: 0.42,                   // lo que bajan al tocar un borde
  shotSpeed: 26, shotCooldown: 0.14,
  bombSpeed: 5.5, bombEvery: 3.4, bombMin: 1.2, bombPerWave: 0.18,
  killPoints: 40, waveBonus: 500,
  nextWave: 1.4,                    // pausa entre oleadas
};

/** Filas de la oleada n (de 3 a 5). */
export const waveRows = (wave) => Math.min(5, 2 + Math.ceil(wave / 2));
