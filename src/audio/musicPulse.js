import { audio } from './context.js';
import { livePulse } from './music/sequencer.js';
import { songPulse } from './songs/pulse.js';

/** Golpe del pulso de lo que suena (canción o música en directo), para que el fondo lata con ella. */
export const musicPulse = () => (audio.songsOn ? songPulse() : livePulse());
