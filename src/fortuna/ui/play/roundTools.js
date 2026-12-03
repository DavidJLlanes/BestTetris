import { $ } from '../../../util/dom.js';
import { on } from '../../../app/bus.js';
import { app } from '../../../app/state.js';
import { press } from '../../../input/press.js';
import { setInput } from '../../../input/setInput.js';
import { runaById } from '../../runas/index.js';
import { talismanIcon } from '../icons/talismanIcons.js';
import { esc } from '../esc.js';

const DISCARD_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12M9 7V5h6v2M8 7l1 12h6l1-12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Botones de la ronda bajo el marcador: tus runas (tócala para usarla) y descartar con los que quedan. */
function render(g) {
  const box = $('f-tools');
  if (!g || !g.hooks.fortuna) { box.innerHTML = ''; return; }
  const c = g.custom, runas = c.run.runas || [];
  const chips = runas.map((id, i) => {
    const r = runaById(id), usable = r.when === 'round' && !c.noRunas;
    return `<button class="f-tool runa${usable ? '' : ' off'}" data-runa="${i}" style="--rc:${r.color}" title="${esc(r.name)}: ${esc(r.desc)}${usable ? ` (${i + 1})` : c.noRunas ? ' · El Mudo no te deja' : ' · se usa entre rondas'}" aria-label="${esc(r.name)}">${talismanIcon(r.icon)}<small>${i + 1}</small></button>`;
  });
  chips.push(`<button class="f-tool discard${c.discards ? '' : ' off'}" data-discard title="Descartar la pieza (D)" aria-label="Descartar la pieza, quedan ${c.discards}">${DISCARD_SVG}<b>${c.discards}</b></button>`);
  box.innerHTML = chips.join('');
}

export function bindRoundTools() {
  const box = $('f-tools');
  box.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    e.preventDefault();
    setInput('touch');
    press(b.dataset.discard !== undefined ? 'discard' : `runa${+b.dataset.runa + 1}`);
  });
  for (const ev of ['gameStart', 'fortunaRuna', 'fortunaDiscard']) on(ev, ({ game }) => render(game));
  on('menu', () => render(null));
  on('finish', () => render(app.game));
}
