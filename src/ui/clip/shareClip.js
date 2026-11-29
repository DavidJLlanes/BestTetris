import { downloadBlob } from '../../share/shareCard.js';

/** Comparte el vídeo con la hoja del sistema; si no se puede, lo descarga. Devuelve el texto de estado. */
export async function shareClip(blob, name) {
  const file = new File([blob], name, { type: blob.type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Mi jugada en BestTris', text: '¿A que no haces esto en BestTris?' });
      return '¡Clip compartido! Que tiemblen.';
    } catch (e) { if (e && e.name === 'AbortError') return ''; }
  }
  downloadBlob(blob, name);
  return 'Clip guardado en tus descargas.';
}
