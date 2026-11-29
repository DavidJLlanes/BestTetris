import { app } from '../../app/state.js';
import { on } from '../../app/bus.js';
import { getMode } from '../../modes/registry.js';
import { playReplay } from '../playReplay.js';
import { trimReplay } from './trimReplay.js';
import { pickMime } from './pickMime.js';
import { drawClipFrame } from './drawClipFrame.js';
import { clipState as c } from './clipState.js';

const SECS = 18, MAX_MS = 30000, TAIL_MS = 1300, WIDTH = 540;

/** Graba un clip con los últimos segundos de la partida: la reproduce recortada y la filma. */
export function recordClip(replay, onDone) {
  const mime = pickMime(), base = getMode(replay.mode);
  if (!mime || !base || c.active) return false;
  const board = document.getElementById('board');
  const cv = document.createElement('canvas');
  cv.width = WIDTH; cv.height = Math.round(WIDTH * 1.9);
  const ctx = cv.getContext('2d');
  const chunks = [], rec = new MediaRecorder(cv.captureStream(30), { mimeType: mime, videoBitsPerSecond: 2_500_000 });
  rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  rec.onstop = () => {
    cancelAnimationFrame(c.raf);
    c.active = false; document.body.classList.remove('clip-rec');
    c.blob = new Blob(chunks, { type: mime.split(';')[0] });
    c.name = `besttris-${base.id}.${mime.includes('mp4') ? 'mp4' : 'webm'}`;
    onDone(c.blob);
  };
  const frame = () => {
    if (app.game) drawClipFrame(ctx, board, { title: base.name, score: app.game.score });
    c.raf = requestAnimationFrame(frame);
  };
  Object.assign(c, { active: true, recorder: rec, blob: null });
  document.body.classList.add('clip-rec');
  playReplay(trimReplay(replay, base, SECS));
  frame(); rec.start(500);
  const stop = () => { if (rec.state === 'recording') rec.stop(); };
  setTimeout(stop, MAX_MS);
  c.stop = () => setTimeout(stop, TAIL_MS);
  return true;
}

/** Cuando la repetición del clip termina (o se sale de ella) se cierra la grabación. */
export function watchClip() {
  on('finish', ({ game }) => { if (c.active && game.mode === 'replay' && c.stop) c.stop(); });
  on('gameStart', ({ game }) => { if (c.active && game.mode !== 'replay' && c.recorder.state === 'recording') c.recorder.stop(); });
}
