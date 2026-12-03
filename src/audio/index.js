/** Fachada de audio: lo único que importa el resto de la aplicación. */
import { audio, initAudio, applyVolumes } from './context.js';
export { initAudio } from './context.js';
export { unlockAudio } from './unlockAudio.js';
export { playSfx } from './sfx/playSfx.js';
export { startMusic, stopMusic, restartMusic, setMusicLevel, setMusicTension, setMusicTranspose, setMusicStyle, musicNow, setMusicCombo } from './music/sequencer.js';
export { playMusical } from './sfx/playMusical.js';
export { duckMusic } from './music/duckMusic.js';

export function setVolumes(music, sfx) { audio.musicVol = music; audio.sfxVol = sfx; applyVolumes(); }
export function setMuted(m) { audio.muted = m; applyVolumes(); }
export function isMuted() { return audio.muted; }
export { startMenuAmbience, stopMenuAmbience, menuAmbienceOn } from './ambient/menuAmbience.js';
export { menuNote, menuChord } from './ambient/menuNote.js';
export { setMenuKey } from './ambient/menuKey.js';
export { musicPulse } from './musicPulse.js';
export { useSongs } from './useSongs.js';
export const songsOn = () => !!audio.songsOn;
export const audioReady = () => !!audio.ctx;
