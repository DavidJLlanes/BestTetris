/** Fachada del reproductor de canciones. */
import { songs } from './state.js';
import { advanceSong } from './scene.js';

songs.onNearEnd = advanceSong;

export { setSongScene, stopSongs, resumeSongs } from './scene.js';
export { songNext, songPrev, songToggle, playSongById, songPlaying, currentSong } from './controls.js';
export { onSongChange } from './listeners.js';
export { songPulse } from './pulse.js';
export { kickSongs } from './gesture.js';
export { isTrackOpen } from './available.js';
