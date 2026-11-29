/** Ajustes de Gemas a juego. */
export const GEMS = {
  minGroup: 8,        // gemas del mismo color juntas para estallar (dos piezas iguales que se tocan)
  twinChance: 0.3,    // probabilidad de que la siguiente pieza repita color
  popTime: 0.36,      // segundos que brilla un grupo antes de estallar
  fallTime: 0.24,     // segundos de caída en la cascada
  gemPoints: 20,      // por gema, por nivel y por eslabón de la cadena
  skip: new Set(['G', 'X']), // la roca y las gemas apagadas no forman grupos
};
