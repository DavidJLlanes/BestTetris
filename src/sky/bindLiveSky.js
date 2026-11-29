import { app } from '../app/state.js';
import { decor } from '../decor/state.js';
import { paintMenuSky } from '../menuScene/paintSky.js';
import { skyPhase, SKY_PHASES } from './skyPhase.js';
import { launchMeteor } from './launchMeteor.js';

const CHECK_MS = 5 * 60 * 1000;

/**
 * Cielo vivo: el fondo se tiñe según la hora real (amanecer, día, atardecer, noche) y de vez en
 * cuando cruza una estrella fugaz (más de noche). Nada por fotograma: un cambio de clase cada
 * pocos minutos y una animación CSS corta. Sin fugaces con «Reducir efectos» o calidad baja.
 */
export function bindLiveSky() {
  let phase = null;
  const update = () => {
    const p = skyPhase();
    if (p === phase) return;
    phase = p; document.body.dataset.sky = p;
    paintMenuSky();
  };
  update();
  setInterval(update, CHECK_MS);
  const next = () => {
    const [a, b] = SKY_PHASES[phase].meteor;
    setTimeout(() => { shoot(); next(); }, (a + Math.random() * (b - a)) * 1000);
  };
  const shoot = () => {
    if (document.hidden || app.settings.calm || app.settings.focus || decor.quality === 'low') return;
    const inMenu = !document.getElementById('ov-menu').hidden;
    launchMeteor(document.getElementById(inMenu ? 'menu-meteor' : 'decor-meteor'));
  };
  next();
}
