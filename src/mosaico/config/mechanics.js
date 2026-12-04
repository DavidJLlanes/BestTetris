/**
 * Obstáculos de Mosaico y dónde aparecen por primera vez (barrio y nivel dentro del barrio).
 * Ese primer nivel es más suave y su ficha lo presenta con `intro`.
 */
export const MECHANICS = {
  gems: { barrio: 0, at: 5, name: 'Gemas', intro: 'Algunos bloques llevan una gema. Limpia su fila o su columna para recogerla.' },
  color: { barrio: 1, at: 0, name: 'Misiones de color', intro: 'Solo cuentan las líneas que completes con una pieza del color pedido.' },
  ice: { barrio: 1, at: 10, name: 'Hielo', intro: 'El hielo cubre un bloque. Limpia su línea para romperlo y que el bloque se vaya con él.' },
  stone: { barrio: 2, at: 0, name: 'Piedra', intro: 'La piedra no se rompe: cuenta para llenar líneas, pero se queda donde está.' },
  locks: { barrio: 3, at: 0, name: 'Candados', intro: 'Una línea con un candado no se puede limpiar. Limpia una línea pegada a él para abrirlo.' },
  bombs: { barrio: 4, at: 0, name: 'Bombas', intro: 'Cada pieza que pones acerca la bomba a cero. Limpia su línea antes o perderás el nivel.' },
  ice2: { barrio: 5, at: 0, name: 'Hielo doble', intro: 'Este hielo tiene dos capas: hay que limpiar su línea dos veces.' },
};

/** Obstáculos disponibles en el nivel (barrio b, índice i). */
export const mechanicsAt = (b, i) => Object.keys(MECHANICS).filter((k) => b > MECHANICS[k].barrio || (b === MECHANICS[k].barrio && i >= MECHANICS[k].at));

/** El obstáculo que estrena el nivel, si estrena alguno. */
export const introAt = (b, i) => Object.keys(MECHANICS).find((k) => MECHANICS[k].barrio === b && MECHANICS[k].at === i) || null;
