import { audio } from './context.js';
import { stopMusic } from './music/sequencer.js';
import { stopMenuAmbience } from './ambient/menuAmbience.js';
import { setSongScene } from './songs/scene.js';

/** Elige entre canciones (true) y música generada en directo (false). */
export function useSongs(on) {
  if (audio.songsOn === on) return;
  audio.songsOn = on;
  if (on) { stopMusic(); stopMenuAmbience(); } else setSongScene(null);
}
