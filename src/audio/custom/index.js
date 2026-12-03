/** Fachada de la música propia (guardada solo en este dispositivo). */
export { custom } from './state.js';
export { loadCustom } from './loadCustom.js';
export { customTrack } from './customTrack.js';
export { importMany } from './importMany.js';
export { importSong } from './importSong.js';
export { removeSong, restoreOriginal } from './removeSong.js';
export { onCustomChange, emitCustomChange } from './changes.js';
export { isPersisted, askPersist } from './persist.js';
export { customUsage } from './usage.js';
export { mb } from './validateFile.js';
