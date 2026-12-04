/**
 * Monedas de Mosaico. Se ganan jugando (nunca se compran) y sirven para potenciadores y, más
 * adelante, para iluminar la ciudad. Un nivel da más la primera vez; repetirlo solo paga las
 * estrellas nuevas, así no compensa repetir el nivel 1 sin fin.
 */
export const COINS = {
  start: 100,      // monedas al empezar
  firstWin: 20,    // al superar un nivel por primera vez
  replay: 3,       // al volver a superarlo
  perStar: 10,     // por cada estrella nueva
  boss: 40,        // extra al vencer por primera vez al jefe de un barrio
  freePer: 400,    // partida libre: 1 moneda cada tantos puntos
  freeMax: 50,     // y como mucho tantas por partida
};

/** Giros: en la partida libre se empieza con unos y se ganan limpiando líneas. */
export const SPINS = { free: 2, freeEvery: 10, freeMax: 3 };
