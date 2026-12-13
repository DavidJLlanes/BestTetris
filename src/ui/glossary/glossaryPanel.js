import { $ } from '../../util/dom.js';
import { pushOverlay, onOpen } from '../overlays.js';
import { TERMS, SECTIONS } from './terms.js';
import { termHtml, paintTermIcons } from './termIcon.js';
import { markTermSeen } from './seenTerms.js';

let focus = null;

function render() {
  const box = $('gl-list');
  box.innerHTML = SECTIONS.map((s) => `<section><h3 class="sub">${s.title}</h3><ul class="gl-terms">${
    s.ids.map((id) => `<li id="gl-${id}">${termHtml(id)}</li>`).join('')}</ul></section>`).join('');
  paintTermIcons(box);
}

/** Abre el glosario; con un término, lo enseña resaltado. */
export function openGlossary(id = null) {
  focus = id && TERMS[id] ? id : null;
  pushOverlay('ov-glossary');
}

export function bindGlossary() {
  onOpen('ov-glossary', () => {
    render();
    const el = focus && $(`gl-${focus}`);
    if (!el) { $('gl-list').closest('.card').scrollTop = 0; return; }
    markTermSeen(focus);
    el.classList.add('hi');
    requestAnimationFrame(() => el.scrollIntoView({ block: 'center' }));
  });
  // cualquier [data-term] fuera de la ficha del Viaje (que lo explica en el sitio) abre el glosario
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-glossary]');
    if (b) openGlossary(b.dataset.glossary || null);
  });
}
