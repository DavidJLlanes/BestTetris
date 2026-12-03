import { songs } from './state.js';

/**
 * iPhone solo deja arrancar un <audio> dentro de un gesto. En cada toque se reintenta el plato que
 * debería sonar y no suena (por ejemplo, la música del menú que se pidió antes del primer toque).
 */
export function kickSongs() {
  const d = songs.decks[songs.active];
  if (songs.wanted && !songs.userPaused && d && d.track && d.el.paused && !document.hidden) d.el.play().catch(() => {});
}
