/**
 * Sellos: una marca en una pieza de tu bolsa, aparte de su mejora. Se activan cuando algún bloque
 * de la pieza entra en las líneas que se limpian.
 */
export const SELLOS = {
  rojo: { name: 'Sello rojo', desc: 'Su mejora se activa dos veces', color: '#ff4f6a' },
  dorado: { name: 'Sello dorado', desc: '+2 monedas al limpiarse', color: '#ffcf3d' },
  azul: { name: 'Sello azul', desc: 'Crea una runa al limpiarse (si te cabe)', color: '#4fa3ff' },
  violeta: { name: 'Sello violeta', desc: 'Sube un nivel la jugada que hace', color: '#b06bff' },
};
export const SELLO_IDS = Object.keys(SELLOS);
export const SEAL_PRICE = 5;
