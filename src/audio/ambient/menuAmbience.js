import { audio } from '../context.js';
import { mtof } from '../voices/mtof.js';
import { menuKey } from './menuKey.js';

const ROOT = 50; // Re grave
const CHORDS = [[0, 7, 14, 16], [-3, 4, 9, 12], [-7, 0, 5, 9], [-5, 2, 7, 11]]; // I · vi · IV · V
const CHANGE_S = 7.5;
const VOL = 0.045;
const amb = { on: false, voices: [], gain: null, filter: null, lfo: null, step: 0, timer: 0 };

function setChord(t) {
  const c = CHORDS[amb.step % CHORDS.length];
  amb.voices.forEach((o, i) => o.frequency.setTargetAtTime(mtof(ROOT + menuKey.transpose + c[i % c.length]), t, 0.9));
}

/**
 * Fondo sonoro del menú: un colchón suave de cuatro voces que pasa por cuatro acordes muy
 * despacio, en la tonalidad del tramo del Viaje. Va por el bus de música (respeta su volumen y
 * el silencio) y entra y sale con fundidos largos.
 */
export function startMenuAmbience() {
  if (amb.on || !audio.ctx || audio.ctx.state !== 'running' || audio.songsOn) return;
  const ctx = audio.ctx, t = ctx.currentTime;
  amb.on = true;
  amb.gain = ctx.createGain();
  amb.gain.gain.setValueAtTime(0.0001, t);
  amb.gain.gain.exponentialRampToValueAtTime(VOL, t + 3);
  amb.filter = ctx.createBiquadFilter();
  amb.filter.type = 'lowpass'; amb.filter.frequency.value = 900; amb.filter.Q.value = 0.7;
  amb.lfo = ctx.createOscillator(); const depth = ctx.createGain();
  amb.lfo.frequency.value = 0.07; depth.gain.value = 380;
  amb.lfo.connect(depth); depth.connect(amb.filter.frequency); amb.lfo.start(t);
  amb.filter.connect(amb.gain); amb.gain.connect(audio.music);
  amb.voices = [0, 1, 2, 3].map((i) => {
    const o = ctx.createOscillator();
    o.type = i % 2 ? 'sine' : 'triangle'; o.detune.value = (i - 1.5) * 5;
    o.connect(amb.filter); o.start(t);
    return o;
  });
  setChord(t);
  amb.timer = setInterval(() => { amb.step++; if (audio.ctx) setChord(audio.ctx.currentTime); }, CHANGE_S * 1000);
}

export function stopMenuAmbience() {
  if (!amb.on) return;
  amb.on = false;
  clearInterval(amb.timer);
  const t = audio.ctx.currentTime, { voices, gain, lfo } = amb;
  gain.gain.cancelScheduledValues(t);
  gain.gain.setTargetAtTime(0.0001, t, 0.35);
  [...voices, lfo].forEach((o) => o.stop(t + 1.8));
}

export const menuAmbienceOn = () => amb.on;
