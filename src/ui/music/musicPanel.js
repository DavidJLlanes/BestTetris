import { $ } from '../../util/dom.js';
import { onOpen } from '../overlays.js';
import { onSongChange } from '../../audio/songs/index.js';
import { onCustomChange } from '../../audio/custom/changes.js';
import { renderModeLists } from './renderModeLists.js';
import { renderTrackList, markNow } from './renderTrackList.js';
import { renderCredits } from './renderCredits.js';
import { bindMiniPlayer } from './miniPlayer.js';

/** Ajustes > Música: reproductor y pantalla de canciones, listas por modo y créditos. */
export function bindMusicPanel() {
  bindMiniPlayer();
  onOpen('ov-music', () => { renderModeLists($('mu-modes')); renderTrackList($('mu-lists')); renderCredits($('mu-credits')); });
  onSongChange(() => markNow($('mu-lists')));
  onCustomChange(() => { if (!$('ov-music').hidden) renderTrackList($('mu-lists')); });
}
