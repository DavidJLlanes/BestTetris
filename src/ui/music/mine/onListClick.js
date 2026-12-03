import { initAudio, playSfx } from '../../../audio/index.js';
import { playSongById } from '../../../audio/songs/index.js';
import { removeSong, restoreOriginal } from '../../../audio/custom/index.js';
import { askRestore } from './restoreCard.js';
import { addToList, swapSlot } from './addSongs.js';

/** Un solo escuchador para todas las tarjetas: escuchar, cambiar, quitar, añadir y restaurar. */
export async function onListClick(e, busy, render) {
  const b = e.target.closest('[data-act]');
  if (!b || busy.on) return;
  const row = b.closest('.mm-slot'), card = b.closest('.mm-list, .mm-restore');
  const act = b.dataset.act;
  initAudio();
  if (act === 'play') { playSongById(row.dataset.id); return; }
  playSfx('ui');
  if (act === 'remove') { await removeSong(row.dataset.id); return; }
  if (act === 'restore') { askRestore(card); return; }
  if (act === 'restore-no') { render(); return; }
  if (act === 'restore-yes') { await restoreOriginal(); return; }
  if (act === 'add') await addToList(card, busy, render);
  if (act === 'swap') await swapSlot(card, row.dataset.id, busy, render);
}
