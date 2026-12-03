import { CUSTOM_RULES, CUSTOM_GUIDE } from '../../config/music/customGuide.js';
import { validateFile } from './validateFile.js';
import { analyzeSong } from './analyze/analyzeSong.js';
import { dbPutSong } from './db/songsDb.js';
import { register } from './register.js';
import { slotName } from './slotName.js';

/**
 * Guarda un archivo en un hueco: lo comprueba, lo analiza y lo guarda tal cual en el dispositivo.
 * Devuelve null si fue bien o el motivo del rechazo.
 */
export async function importSong(slot, file) {
  const bad = validateFile(file);
  if (bad) return bad;
  let info;
  try { info = await analyzeSong(await file.arrayBuffer(), (CUSTOM_GUIDE[slot.list] || {}).lufs ?? -14); }
  catch { return 'no se puede leer como audio'; }
  const len = info.end - info.start;
  if (len < CUSTOM_RULES.minSecs) return `dura ${Math.round(len)} s y debe durar al menos ${CUSTOM_RULES.minSecs} s`;
  if (len > CUSTOM_RULES.maxSecs) return 'dura más de 10 minutos';
  const blob = new Blob([file], { type: file.type || 'audio/mpeg' });
  const rec = { id: slot.id, blob, name: slotName(file.name), file: file.name, size: file.size, addedAt: Date.now(), ...info };
  try { await dbPutSong(rec); } catch { return 'no cabe en el espacio del navegador'; }
  register(rec);
  return null;
}
