import { trophyArtUrl } from './trophyArtUrl.js';

/**
 * Contenido del círculo de un aviso: la medalla del logro si tiene id, o su icono de texto
 * (subida de nivel, «Actualizado»…). Sin id no se pide ninguna imagen: antes salía rota.
 */
export function toastIcon(a) {
  if (a.id) return `<img src="${trophyArtUrl(a.id)}" alt="">`;
  return String(a.icon ?? '★').replace(/[<>&]/g, '');
}
