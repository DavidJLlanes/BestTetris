import { fx } from './state.js';

export function resetEffects() {
  fx.particles = []; fx.texts = []; fx.trails = []; fx.rowOffsets = [];
  fx.afterimages = []; fx.rings = []; fx.sweeps = [];
  fx.lockFlash = null; fx.lockLight = null; fx.intro = null; fx.levelFlash = 0; fx.shake = 0;
  fx.bounce.x = 0; fx.bounce.v = 0;
  fx.zoom.x = 0; fx.zoom.v = 0;
  fx.slow = null; fx.overT = 0; fx.hitStop = 0;
}
