import { $ } from '../../../util/dom.js';
import { onOpen } from '../../overlays.js';
import { MUSIC_LISTS } from '../../../config/music/lists.js';
import { onCustomChange, custom } from '../../../audio/custom/index.js';
import { onSongChange } from '../../../audio/songs/index.js';
import { listCard } from './listCard.js';
import { restoreCard } from './restoreCard.js';
import { renderSpace } from './renderSpace.js';
import { onListClick } from './onListClick.js';
import { markPlaying } from './markPlaying.js';

const busy = { on: false };

/**
 * Dos columnas de la misma altura en pantallas anchas (4+6+6+4+18 canciones y 6+6+8+14 + restaurar);
 * en el móvil las columnas desaparecen y las tarjetas vuelven a su orden natural.
 */
const COLUMNS = [['menu', 'calma', 'flujo', 'especiales', 'fortuna'], ['energia', 'intensa', 'arcade', 'mosaico', 'restore']];

/** Pinta todas las listas y la tarjeta de restaurar. */
function render() {
  if (busy.on) return; // mientras se importan, cada tarjeta muestra su progreso
  const cards = new Map(MUSIC_LISTS.map((l, i) => [l.id, Object.assign(listCard(l), { style: `order:${i}` })]));
  cards.set('restore', Object.assign(restoreCard(custom.byId.size), { style: `order:${MUSIC_LISTS.length}` }));
  $('mm-lists').replaceChildren(...COLUMNS.map((ids) => {
    const col = document.createElement('div');
    col.className = 'mm-col';
    col.append(...ids.map((id) => cards.get(id)));
    return col;
  }));
  renderSpace();
}

/** Ajustes > Tu propia música: subir, cambiar, quitar y restaurar. */
export function bindMyMusicPanel() {
  onOpen('ov-mymusic', render);
  onCustomChange(() => { if (!$('ov-mymusic').hidden) render(); });
  onSongChange(() => markPlaying($('mm-lists')));
  $('mm-lists').addEventListener('click', (e) => onListClick(e, busy, render));
}
