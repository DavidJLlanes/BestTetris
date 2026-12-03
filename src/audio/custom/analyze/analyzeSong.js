import { decode, ANALYSIS_RATE } from './decode.js';
import { toMono } from './toMono.js';
import { findTrim } from './findTrim.js';
import { loudness } from './loudness.js';
import { peak } from './peak.js';
import { estimateBeat } from './estimateBeat.js';

/**
 * Analiza una canción al importarla (el archivo no se toca): dónde empieza y acaba sin silencios,
 * cuánto subir o bajar el volumen para igualarla con las originales y su tempo para el pulso.
 */
export async function analyzeSong(arrayBuffer, targetLufs) {
  const buf = await decode(arrayBuffer);
  const rate = buf.sampleRate || ANALYSIS_RATE, x = toMono(buf);
  const { start, end } = findTrim(x, rate);
  const a = Math.floor(start * rate), b = Math.floor(end * rate);
  const body = Array.from({ length: buf.numberOfChannels }, (_, c) => buf.getChannelData(c).subarray(a, b));
  const lufs = loudness(body, rate);
  const room = 1 / Math.max(peak(body), 0.05); // nunca más alto de lo que deja su pico
  const gain = Number.isFinite(lufs) ? Math.min(4, room, Math.max(0.2, 10 ** ((targetLufs - lufs) / 20))) : 1;
  const { bpm, beat } = estimateBeat(x, rate, start + Math.min(20, (end - start) / 4));
  return { duration: +(buf.length / rate).toFixed(3), start, end, gain: +gain.toFixed(3), lufs: +lufs.toFixed(1), bpm, beat };
}
