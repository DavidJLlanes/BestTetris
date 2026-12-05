import { $ } from '../../util/dom.js';
import { FAMILIES } from '../../config/families.js';
import { load, save } from '../../storage/store.js';
import { registerTabs } from '../nav/navHandlers.js';
import { padFocus } from '../nav/padFocus.js';
import { menuNote } from '../../audio/index.js';
import { FAMILY_ICONS } from './familyIcons.js';

let current = null;

/** La recomendación desaparece al terminar o cerrarla; la partida y su progreso no se modifican. */
export function refreshTutorialPromo() {
  const card = $('mode-list').querySelector('[data-mode=tutorial]');
  if (!card) return;
  const show = current === card.dataset.family && !load('tutorialDone', false) && !load('tutorialBannerDismissed', false);
  card.closest('.tutorial-promo').hidden = !show;
  card.hidden = !show;
  card.classList.toggle('suggested', show);
}

/** Enseña solo las tarjetas de una familia; la rejilla entra con un leve deslizamiento. */
export function setFamily(id, { dir = 0, focus = false } = {}) {
  const fam = FAMILIES.find((f) => f.id === id) || FAMILIES[0];
  const list = $('mode-list');
  current = fam.id;
  list.querySelectorAll('.mode').forEach((c) => { c.hidden = c.dataset.family !== fam.id; });
  refreshTutorialPromo();
  list.dataset.family = fam.id;
  list.style.setProperty('--fam', fam.color);
  $('families').querySelectorAll('[data-family]').forEach((t) => {
    const on = t.dataset.family === fam.id;
    t.classList.toggle('on', on);
    t.setAttribute('aria-selected', on);
  });
  if (dir) {
    list.classList.remove('swap-l', 'swap-r');
    void list.offsetWidth;
    list.classList.add(dir > 0 ? 'swap-r' : 'swap-l');
  }
  save('menuFamily', fam.id, { silent: true });
  if (focus) padFocus(list.querySelector(`.mode[data-family="${fam.id}"]`), false);
}

/** Pasa a la familia anterior o siguiente (LB/RB, Q/E o deslizar el dedo). */
export function stepFamily(d) {
  const i = FAMILIES.findIndex((f) => f.id === current);
  const next = FAMILIES[(i + d + FAMILIES.length) % FAMILIES.length];
  const wasInGrid = $('mode-list').contains(document.activeElement) || $('families').contains(document.activeElement);
  setFamily(next.id, { dir: d, focus: wasInGrid && document.documentElement.classList.contains('pad-nav') });
  menuNote(FAMILIES.indexOf(next) / (FAMILIES.length - 1));
}

/** Pestañas de las familias de modos, con LB/RB pintados para el mando. */
export function bindFamilyTabs() {
  const bar = $('families');
  bar.innerHTML = FAMILIES.map((f, i) => `
    <button role="tab" class="fam" data-family="${f.id}" style="--fc:${f.color}">
      ${i === 0 ? '<kbd class="pad-hint">LB</kbd>' : ''}${FAMILY_ICONS[f.icon] || ''}<span>${f.name}</span>${i === FAMILIES.length - 1 ? '<kbd class="pad-hint">RB</kbd>' : ''}
    </button>`).join('');
  bar.addEventListener('click', (e) => {
    const t = e.target.closest('[data-family]');
    if (!t || t.dataset.family === current) return;
    const d = FAMILIES.findIndex((f) => f.id === t.dataset.family) - FAMILIES.findIndex((f) => f.id === current);
    setFamily(t.dataset.family, { dir: Math.sign(d) });
    menuNote(FAMILIES.findIndex((f) => f.id === t.dataset.family) / (FAMILIES.length - 1));
  });
  registerTabs('ov-menu', stepFamily);
  setFamily(load('menuFamily', FAMILIES[0].id));
}
