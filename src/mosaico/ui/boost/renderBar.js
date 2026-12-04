import { $ } from '../../../util/dom.js';
import { mz } from '../../flow/state.js';
import { boostCount } from '../../store/boostCount.js';
import { coins } from '../../store/coins.js';
import { COIN_ICON } from './boostIcons.js';
import { barCache } from './barCache.js';
import { app } from '../../../app/state.js';

const END_KEY = { pad: ' (B)', keys: ' (T)' };

/** Qué lleva cada botón: giros que quedan, unidades, precio (si hay que comprarlo) o nivel en que se abre. */
function badge(b, g, money) {
  if (b.id === 'rotate') return { n: g.spins, off: g.spins <= 0 };
  if (b.locked) return { html: `Nv ${b.from}`, off: true };
  const n = boostCount(b.id);
  if (n) return { n };
  return { html: `${COIN_ICON}${b.price}`, off: money < b.price, buy: true };
}

/** Barra de potenciadores: números, botón activo (diana), foco del mando y aviso de atasco. */
export function renderBar() {
  const g = mz.game;
  if (!g) return;
  const money = coins();
  const info = barCache.items.map((b) => badge(b, g, money));
  const key = JSON.stringify([info, mz.aim && mz.aim.id, mz.bar.on && mz.bar.i, g.stuck, g.over, app.lastInput]);
  if (key === barCache.key) return;
  barCache.key = key;
  const btns = $('mz-boost').children;
  info.forEach((s, i) => {
    const el = btns[i], b = barCache.items[i];
    el.querySelector('.mz-bt-n').innerHTML = s.html ?? s.n;
    el.classList.toggle('off', !!s.off || g.over);
    el.classList.toggle('buy', !!s.buy);
    el.classList.toggle('on', !!mz.aim && mz.aim.id === b.id);
    el.classList.toggle('focus', mz.bar.on && mz.bar.i === i);
    el.classList.toggle('hint', !!g.stuck && !s.off && !b.locked && b.id !== 'rotate');
  });
  const st = $('mz-stuck');
  st.hidden = !g.stuck || g.over;
  if (g.stuck) $('mz-stuck-t').textContent = (g.stuck === 'pieces' ? 'Sin piezas. Usa «+5 piezas» o termina' : 'No cabe ninguna pieza. Usa un potenciador o termina') + (END_KEY[app.lastInput] || '') + '.';
}
