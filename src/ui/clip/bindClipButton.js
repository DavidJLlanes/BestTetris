import { $ } from '../../util/dom.js';
import { on } from '../../app/bus.js';
import { replayState } from '../../replay/watchReplay.js';
import { pickMime } from '../../replay/clip/pickMime.js';
import { recordClip } from '../../replay/clip/recordClip.js';
import { clipState } from '../../replay/clip/clipState.js';
import { shareClip } from './shareClip.js';

/**
 * «Guardar clip» en el resumen: graba en vídeo los últimos segundos de la partida y, al acabar,
 * el mismo botón pasa a «Compartir clip». El vídeo se hace en el propio dispositivo, sin subir nada.
 */
export function bindClipButton() {
  const btn = $('btn-clip'), status = $('over-share-status');
  let source = null;
  const set = (text, mode, disabled = false) => { btn.textContent = text; btn.dataset.mode = mode; btn.disabled = disabled; btn.hidden = !mode; };
  on('finish', ({ game }) => {
    if (game.mode === 'replay') {
      if (clipState.active) set('Montando el clip…', 'wait', true);
      else if (clipState.blob) set('📤 Compartir clip', 'share');
      else set('', '');
      return;
    }
    clipState.blob = null;
    source = replayState.last;
    if (source && pickMime()) set('🎬 Guardar clip', 'make'); else set('', '');
  });
  btn.addEventListener('click', async () => {
    if (btn.dataset.mode === 'make' && source) {
      recordClip(source, () => { set('📤 Compartir clip', 'share'); status.textContent = 'Clip listo. ¡A presumir!'; });
    } else if (btn.dataset.mode === 'share' && clipState.blob) {
      status.textContent = await shareClip(clipState.blob, clipState.name);
    }
  });
}
