import { $ } from '../../../util/dom.js';
import { on } from '../../../app/bus.js';
import { talismanChip } from '../talismanCard.js';
import { contratoById } from '../../config/contratos.js';
import { esc } from '../esc.js';
import { playSfx } from '../../../audio/index.js';

/**
 * Barra de talismanes de la partida (arriba, en lugar de la ficha del jugador): uno por hueco, en
 * el orden en que se aplican. Al activarse salta y enseña lo que suma.
 */
export function bindTalismanBar() {
  on('gameStart', ({ game }) => {
    const f = !!game.hooks.fortuna;
    document.body.classList.toggle('is-fortuna', f);
    if (!f) return;
    const c = game.custom, bar = $('f-bar');
    const k = c.contract && contratoById(c.contract);
    bar.innerHTML = (c.run.talismans.map((t, i) => talismanChip(t, i, i < c.mute)).join('') || '<small class="f-bar-empty">Sin talismanes</small>')
      + (k ? `<span class="fcontract" id="f-contract" title="Contrato: ${esc(k.text(c.target))}"><b>${esc(k.short(c.target))}</b><small>+${k.reward}</small></span>` : '');
  });
  on('menu', () => document.body.classList.remove('is-fortuna'));
  on('fortunaContract', () => { const el = $('f-contract'); if (el) el.classList.add('done'); playSfx('jReward', { i: 4 }); });
}

/** El talismán del hueco `slot` salta y enseña su efecto (p. ej. «+4 mult»). */
export function popChip(slot, label) {
  const chip = $('f-bar').querySelector(`[data-slot="${slot}"]`);
  if (!chip) return;
  chip.querySelector('.fchip-pop').textContent = label.replace(' puntos', '').replace(' mult', ' m');
  chip.classList.remove('hit'); void chip.offsetWidth; chip.classList.add('hit');
}
