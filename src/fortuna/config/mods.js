/**
 * Mejoras de las piezas de tu bolsa. Se activan una vez por jugada si algún bloque de la pieza está
 * en las líneas que se limpian.
 */
export const MODS = {
  cristal: { name: 'Cristal', desc: '×2 mult al limpiarse; 1 de cada 4 veces se rompe', color: '#bff3ff', x: 2, breakChance: 0.25 },
  oro: { name: 'Oro', desc: '+3 monedas al limpiarse', color: '#ffd34f', coins: 3 },
  brillo: { name: 'Brillo', desc: '+40 puntos al limpiarse', color: '#9fe8ff', pts: 40 },
  neon: { name: 'Neón', desc: '+6 mult al limpiarse', color: '#ff5fdc', mult: 6 },
};

export const MOD_IDS = Object.keys(MODS);
