import { $ } from '../../../util/dom.js';
import { customUsage, isPersisted, mb } from '../../../audio/custom/index.js';

/** Espacio que ocupa tu música, barra y si el navegador la protege de borrados por falta de espacio. */
export async function renderSpace() {
  const { used, free, count } = await customUsage();
  const total = free == null ? null : used + free;
  $('mm-bar').parentElement.hidden = !total;
  $('mm-bar').style.transform = `scaleX(${total ? Math.min(1, Math.max(used ? 0.02 : 0, used / total)) : 0})`;
  $('mm-space-txt').textContent = `${count} ${count === 1 ? 'canción tuya' : 'canciones tuyas'} · ${mb(used)}`
    + (free == null ? '' : ` · quedan unos ${free > 1073741824 ? `${(free / 1073741824).toFixed(1).replace('.', ',')} GB` : mb(free)} libres en el navegador`);
  const kept = count ? await isPersisted() : null;
  const keep = $('mm-keep');
  keep.hidden = !count || kept === null;
  keep.classList.toggle('warn', kept === false);
  keep.textContent = kept
    ? 'Protegidas: el navegador no las borrará aunque ande justo de espacio.'
    : 'El navegador no garantiza guardarlas para siempre (Safari puede borrarlas si no abres el juego en unas semanas). Guarda tus archivos originales.';
}
