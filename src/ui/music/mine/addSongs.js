import { importMany, importSong, emitCustomChange, askPersist } from '../../../audio/custom/index.js';
import { trackById } from '../../../audio/songs/available.js';
import { pickFiles } from './pickFiles.js';
import { report } from './report.js';

/** Bloquea los botones mientras se analizan y guardan, y muestra el progreso en la tarjeta. */
async function work(card, busy, render, job) {
  const status = card.querySelector('.mm-status');
  busy.on = true;
  card.classList.add('is-busy');
  let msg = '';
  try { msg = await job((txt) => { status.textContent = txt; }); }
  catch { msg = 'No se pudo guardar. Prueba otra vez.'; }
  busy.on = false;
  render();
  const fresh = document.querySelector(`.mm-list[data-list="${card.dataset.list}"] .mm-status`);
  if (fresh) fresh.textContent = msg;
}

/** «Añadir canciones»: varios archivos a la vez, ordenados por nombre. */
export async function addToList(card, busy, render) {
  const files = await pickFiles({ multiple: true });
  if (!files.length) return;
  await work(card, busy, render, async (say) => report(await importMany(card.dataset.list, files,
    (i, name) => say(`Analizando ${i + 1} de ${Math.min(files.length, card.querySelectorAll('.mm-slot').length)}: ${name}…`))));
}

/** Cambiar un hueco concreto por un archivo. */
export async function swapSlot(card, id, busy, render) {
  const [file] = await pickFiles({ multiple: false });
  if (!file) return;
  await work(card, busy, render, async (say) => {
    say(`Analizando ${file.name}…`);
    askPersist();
    const why = await importSong(trackById(id), file);
    emitCustomChange();
    return why ? `«${file.name}» no: ${why}.` : '1 guardada.';
  });
}
