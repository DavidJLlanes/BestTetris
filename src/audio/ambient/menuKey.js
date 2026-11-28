/** Tonalidad del menú (semitonos sobre Re), la del tramo del Viaje donde está el jugador. */
export const menuKey = { transpose: 0 };
export const setMenuKey = (semitones) => { menuKey.transpose = semitones || 0; };
