import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { saveSettings } from '../../storage/settings.js';
import { initAudio, playSfx } from '../../audio/index.js';
import { songNext, songPrev, songToggle, songPlaying, currentSong, onSongChange } from '../../audio/songs/index.js';
import { ICONS } from './icons.js';
import { trackMeta } from './trackMeta.js';

/** Pinta lo que suena: título, artista y licencia (créditos siempre visibles), y el estado de los botones. */
function paint() {
  const t = currentSong(), s = app.settings, live = s.musicSource === 'live';
  const box = $('song-player');
  box.dataset.state = live ? 'live' : t ? (songPlaying() ? 'on' : 'paused') : 'off';
  $('sp-title').textContent = live ? 'Música generada en directo' : t ? t.title : 'Sin música';
  $('sp-artist').textContent = live ? 'Nace de tus jugadas' : t ? t.artist : 'Toca cualquier botón para empezar';
  $('sp-meta').textContent = !live && t ? trackMeta(t) : '';
  $('sp-play').innerHTML = songPlaying() ? ICONS.pause : ICONS.play;
  const locked = !!t && s.songLock === t.id;
  $('sp-lock').innerHTML = locked ? ICONS.lock : ICONS.unlock;
  $('sp-lock').setAttribute('aria-pressed', String(locked));
  $('sp-lock').title = locked ? 'Fijada: suena en todas las partidas' : 'Fijar esta canción en las partidas';
  ['sp-prev', 'sp-play', 'sp-next', 'sp-lock'].forEach((id) => { $(id).disabled = live; });
  $('set-musical').closest('label').hidden = !live; // las jugadas solo se afinan con la música generada
}

/** Reproductor de Ajustes: anterior, pausa, siguiente y fijar la canción. */
export function bindMiniPlayer() {
  $('sp-prev').innerHTML = ICONS.prev;
  $('sp-next').innerHTML = ICONS.next;
  const act = (fn) => () => { initAudio(); fn(); paint(); };
  $('sp-prev').addEventListener('click', act(songPrev));
  $('sp-next').addEventListener('click', act(songNext));
  $('sp-play').addEventListener('click', act(songToggle));
  $('sp-lock').addEventListener('click', act(() => {
    const t = currentSong();
    if (!t) return;
    app.settings.songLock = app.settings.songLock === t.id ? null : t.id;
    saveSettings(app.settings);
    playSfx('ui');
  }));
  const src = $('set-musicSource');
  src.value = app.settings.musicSource;
  src.addEventListener('input', () => { app.settings.musicSource = src.value; saveSettings(app.settings); setTimeout(paint, 450); });
  onSongChange(paint);
  paint();
  return paint;
}
