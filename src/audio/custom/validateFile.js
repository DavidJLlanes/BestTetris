import { CUSTOM_RULES } from '../../config/music/customGuide.js';

const mb = (n) => `${(n / 1048576).toFixed(1).replace('.', ',')} MB`;

/** Primer filtro, antes de leer el archivo: que parezca audio y no pase del límite. Devuelve el motivo o null. */
export function validateFile(file) {
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  const audioLike = (file.type || '').startsWith('audio/') || CUSTOM_RULES.exts.includes(ext);
  if (!audioLike) return 'no es un archivo de audio';
  if (file.size > CUSTOM_RULES.maxBytes) return `pesa ${mb(file.size)} y el máximo es ${mb(CUSTOM_RULES.maxBytes)}`;
  if (file.size < 1024) return 'está vacío';
  return null;
}

export { mb };
