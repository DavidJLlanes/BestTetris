import { ICONS } from '../icons.js';
import { formatTime } from '../../../util/formatTime.js';
import { mb } from '../../../audio/custom/index.js';
import { currentSong } from '../../../audio/songs/index.js';

const ROLE = { home: 'menú principal', settings: 'ajustes y perfil', results: 'trofeos y resultados', ronda: 'rondas', tienda: 'sala y tienda', jefe: 'guardián', victoria: 'victoria', alta: 'salas altas', gran: 'gran guardián', encrucijada: 'encrucijadas' };
/** Papeles de Mosaico que se llaman distinto que en Fortuna. */
const MOSAICO_ROLE = { nivel: 'niveles', alto: 'barrios altos', jefe: 'jefe de barrio', libre: 'partida libre', ciudad: 'ciudad y tienda', victoria: 'victoria' };

function detail(t) {
  if (t.custom) return [formatTime(t.end - t.start), mb(t.size || 0), t.bpm ? `${Math.round(t.bpm)} BPM` : null].filter(Boolean).join(' · ');
  return `Original: ${t.artist}`;
}

function iconBtn(cls, icon, label, act) {
  const b = document.createElement('button');
  b.className = `mm-act ${cls}`;
  b.innerHTML = icon;
  b.setAttribute('aria-label', label);
  b.title = label;
  b.dataset.act = act;
  return b;
}

/** Un hueco de la lista: número, canción que suena en él (tuya u original) y botones cambiar/quitar. */
export function slotRow(t, n) {
  const row = document.createElement('div');
  row.className = 'mm-slot';
  row.dataset.id = t.id;
  row.classList.toggle('is-mine', !!t.custom);
  const now = currentSong();
  row.classList.toggle('is-now', !!now && now.id === t.id);
  const play = document.createElement('button');
  play.className = 'mm-play';
  play.dataset.act = 'play';
  play.innerHTML = `<span class="mm-n">${n}</span><span class="mu-txt"><b></b><small></small></span>`;
  play.querySelector('b').textContent = t.title;
  play.querySelector('small').textContent = (t.role ? `${(t.list === 'mosaico' ? MOSAICO_ROLE : ROLE)[t.role]} · ` : '') + detail(t);
  play.setAttribute('aria-label', `Escuchar ${t.title}`);
  row.append(play, iconBtn('mm-swap', ICONS.swap, t.custom ? 'Cambiar por otra' : 'Poner una mía aquí', 'swap'));
  if (t.custom) row.append(iconBtn('mm-del', ICONS.remove, 'Quitar la mía (vuelve la original)', 'remove'));
  return row;
}
