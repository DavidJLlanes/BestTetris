/**
 * Álbum del mes de Mosaico: cada mes trae ALBUM_SIZE cromos de la Ciudad Neón (motivos elegidos
 * al azar con la fecha de entre MOTIFS, y su propio color). Salen en orden y sin repetidos.
 * Se consiguen ganando el reto del día, venciendo jefes y juntando estrellas; con el álbum completo
 * llega un premio. Los cromos que sobran se cambian por monedas.
 */
export const ALBUM_SIZE = 20;
export const ALBUM_PRIZE = 500;   // monedas por completar el álbum del mes
export const EXTRA_CARD = 20;     // monedas por cada cromo de más
export const STARS_PER_CARD = 10; // un cromo cada tantas estrellas nuevas

/** Motivos de los cromos: nombre y dibujo (trazos en una caja de 24). */
export const MOTIFS = [
  ['Luna creciente', '<path d="M15 3.5a8.5 8.5 0 1 0 5.5 14.5A7 7 0 0 1 15 3.5z"/>'],
  ['Estrella fugaz', '<path d="M14 4l1.6 3.4 3.7.5-2.7 2.6.7 3.7L14 12.4l-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z"/><path d="M9 15l-5 5M7 13l-3 3M11 17l-3 3"/>'],
  ['Corazón de neón', '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'],
  ['Rayo', '<path d="M13.5 2.5L5 13.5h6l-1 8 8.5-11h-6z"/>'],
  ['Nota', '<path d="M9 18V5.5l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>'],
  ['Gato del tejado', '<path d="M5 20V9l3-4 2 3h4l2-3 3 4v11z"/><circle cx="9.5" cy="12.5" r=".8"/><circle cx="14.5" cy="12.5" r=".8"/><path d="M11 16h2"/>'],
  ['Pez dorado', '<path d="M3 12c3-5 9-6 13-2l4-3v10l-4-3c-4 4-10 3-13-2z"/><circle cx="8" cy="11" r=".8"/>'],
  ['Cohete', '<path d="M12 2.5c3 2.5 4.5 6 4.5 10l-2 3h-5l-2-3c0-4 1.5-7.5 4.5-10z"/><circle cx="12" cy="9.5" r="1.6"/><path d="M9.5 15.5L7 19.5h3M14.5 15.5l2.5 4h-3M12 18v3"/>'],
  ['Planeta', '<circle cx="12" cy="12" r="5.5"/><path d="M3.5 15.5c2.5 1.5 14.5-3.5 17-7"/>'],
  ['Flor de cristal', '<circle cx="12" cy="10" r="2"/><path d="M12 8a3 3 0 1 1 3-3M14 10a3 3 0 1 1 3 3M12 12a3 3 0 1 1-3 3M10 10a3 3 0 1 1-3-3"/><path d="M12 12v9"/>'],
  ['Hoja', '<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19L14 10"/>'],
  ['Diamante', '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/>'],
  ['Corona', '<path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z"/><path d="M4 21h16"/>'],
  ['Llave', '<circle cx="7.5" cy="12" r="4"/><path d="M11.5 12H21M18 12v3M15 12v2"/>'],
  ['Farolillo', '<path d="M9 4h6M8 7h8l1 10H7z"/><path d="M10 20h4M12 17v3M12 4V2"/>'],
  ['Paraguas', '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v7a2 2 0 0 1-4 0"/>'],
  ['Taza humeante', '<path d="M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 11.5h1.5a2.5 2.5 0 0 1 0 5H16M9 3c-1 1.5 1 2 0 4M12.5 3c-1 1.5 1 2 0 4"/>'],
  ['Dado', '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/><circle cx="12" cy="12" r="1"/>'],
  ['Mando', '<path d="M7 8h10a4 4 0 0 1 4 4v2a3 3 0 0 1-5.5 1.6L14 14h-4l-1.5 1.6A3 3 0 0 1 3 14v-2a4 4 0 0 1 4-4z"/><path d="M7.5 10.5v3M6 12h3"/><circle cx="16" cy="11" r=".8"/><circle cx="17.5" cy="13" r=".8"/>'],
  ['Auriculares', '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'],
  ['Cámara', '<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.5-3h4l1.5 3"/>'],
  ['Bicicleta', '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9l3 7h-7M14 6h3"/>'],
  ['Barco', '<path d="M3 16h18l-3 4H6z"/><path d="M12 3v13M12 4l6 9h-6"/>'],
  ['Avión de papel', '<path d="M21 3L3 10.5l7 2.5 2.5 7z"/><path d="M10 13l11-10"/>'],
  ['Sol', '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'],
  ['Nube', '<path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5a4.5 4.5 0 0 1 .5 9.5z"/>'],
  ['Montaña', '<path d="M2.5 20L9 8l4 7 2.5-4 6 9z"/><path d="M7.5 11l1.5 1.5L10.5 11"/>'],
  ['Ola', '<path d="M2.5 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/><path d="M2.5 19.5c3 0 3-3 6-3s3 3 6 3 3-3 6-3M4 10c2-5 7-6 10-3"/>'],
  ['Reloj', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>'],
  ['Bombilla', '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'],
];
