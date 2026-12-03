import { app } from '../../app/state.js';
import { MUSIC_LISTS } from '../../config/music/lists.js';
import { TRACKS } from '../../config/music/tracks/index.js';
import { ACHIEVEMENTS } from '../../achievements/registry.js';
import { initAudio } from '../../audio/index.js';
import { playSongById, isTrackOpen, currentSong } from '../../audio/songs/index.js';
import { ICONS } from './icons.js';

const achName = (id) => (ACHIEVEMENTS.find((a) => a.id === id) || {}).name || id;

function row(t) {
  const open = isTrackOpen(t), now = currentSong();
  const b = document.createElement('button');
  b.className = 'mu-track';
  b.dataset.id = t.id;
  b.classList.toggle('is-now', !!now && now.id === t.id);
  b.classList.toggle('is-locked', app.settings.songLock === t.id);
  b.disabled = !open;
  b.innerHTML = `<span class="mu-ico">${open ? ICONS.play : ICONS.closed}</span><span class="mu-txt"><b></b><small></small></span>`;
  b.querySelector('b').textContent = t.title;
  b.querySelector('small').textContent = open ? t.artist : `Se abre con el logro «${achName(t.unlock)}»`;
  b.addEventListener('click', () => { initAudio(); playSongById(t.id); });
  return b;
}

/** Todas las canciones por listas; tocar una la pone al momento. */
export function renderTrackList(box) {
  box.replaceChildren(...MUSIC_LISTS.map((l) => {
    const sec = document.createElement('details');
    sec.className = 'mu-list';
    if (l.id === 'menu') sec.open = true;
    const sum = document.createElement('summary');
    const items = TRACKS.filter((t) => t.list === l.id);
    sum.textContent = `${l.name} · ${items.length}`;
    sec.append(sum, ...items.map(row));
    return sec;
  }));
}

/** Marca la canción que suena sin volver a pintar la lista. */
export function markNow(box) {
  const now = currentSong();
  box.querySelectorAll('.mu-track').forEach((b) => {
    b.classList.toggle('is-now', !!now && b.dataset.id === now.id);
    b.classList.toggle('is-locked', app.settings.songLock === b.dataset.id);
  });
}
