/** Fachada del reproductor de canciones. */
import { songs } from './state.js';
import { advanceSong } from './scene.js';
import { refreshCustom } from './refreshCustom.js';
import { onCustomChange } from '../custom/changes.js';

songs.onNearEnd = advanceSong;
onCustomChange(refreshCustom);

export { setSongScene, stopSongs, resumeSongs } from './scene.js';
export { songNext, songPrev, songToggle, playSongById, songPlaying, currentSong } from './controls.js';
export { onSongChange } from './listeners.js';
export { songPulse } from './pulse.js';
export { kickSongs } from './gesture.js';
export { isTrackOpen, allTracks } from './available.js';
export { setSongMood } from './tone.js';
export { tapeStop } from './tapeStop.js';
