import { $ } from '../../../util/dom.js';
import { playSfx } from '../../../audio/index.js';
import { pushOverlay } from '../../../ui/overlays.js';
import { registerTabs } from '../../../ui/nav/navHandlers.js';
import { renderAlbum } from './renderAlbum.js';
import { albumState } from './albumState.js';

const step = (d) => {
  const o = Math.max(-11, Math.min(0, albumState.offset + d));
  if (o === albumState.offset) return;
  albumState.offset = o; playSfx('focus'); renderAlbum();
};

/** Álbum: abrir desde el inicio, cambiar de mes (flechas, LB/RB o Q/E). */
export function bindAlbum() {
  $('mz-album').addEventListener('click', () => { albumState.offset = 0; playSfx('ui'); renderAlbum(); pushOverlay('ov-malbum'); });
  $('ma-prev').addEventListener('click', () => step(-1));
  $('ma-next').addEventListener('click', () => step(1));
  registerTabs('ov-malbum', step);
}
