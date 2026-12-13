import { $ } from '../../util/dom.js';
import { TERMS } from '../../ui/glossary/terms.js';
import { termHtml, paintTermIcons } from '../../ui/glossary/termIcon.js';
import { termSeen, markTermSeen } from '../../ui/glossary/seenTerms.js';
import { playSfx } from '../../audio/index.js';

/** Término del glosario que explica cada tipo de objetivo y de reto de estrella. */
export const GOAL_TERM = { lines: 'line', astros: 'astro', dust: 'dust', ice: 'ice', rock: 'garbage', quads: 'quad', multi: 'multi', combo: 'combo', tspin: 'tspin', shooting: 'shooting', holes: 'hole', boss: 'boss' };
export const CHALLENGE_TERM = { noUndo: 'undo', noHold: 'hold', quads: 'quad', combo: 'combo', tspin: 'tspin', perfect: 'perfect', noBooster: 'powers', shooting: 'shooting' };

let shown = null;

/** Enseña (o esconde, si ya estaba) la explicación de un término en la ficha. */
export function explainTerm(id, { fresh = false, toggle = true } = {}) {
  const box = $('jc-explain');
  if (!TERMS[id] || (toggle && shown === id && !box.hidden)) { hideExplain(); return; }
  shown = id;
  markTermSeen(id);
  box.innerHTML = `${termHtml(id, fresh ? ' <em>Nuevo</em>' : '')}<button type="button" class="gl-more" data-glossary="${id}">Glosario</button>`;
  paintTermIcons(box);
  box.hidden = false;
  box.classList.remove('pop');
  void box.offsetWidth;
  box.classList.add('pop');
  document.querySelectorAll('#ov-jlevel [data-term]').forEach((b) => b.classList.toggle('on', b.dataset.term === id));
}

export function hideExplain() {
  shown = null;
  $('jc-explain').hidden = true;
  document.querySelectorAll('#ov-jlevel [data-term].on').forEach((b) => b.classList.remove('on'));
}

/** Al abrir una ficha: si trae algo que el jugador nunca ha visto explicado, se explica solo. */
export function explainNew(ids) {
  const id = ids.find((t) => TERMS[t] && !termSeen(t));
  if (id) explainTerm(id, { fresh: true, toggle: false });
  else hideExplain();
}

/** Tocar cualquier [data-term] de la ficha lo explica en el sitio. */
export function bindLevelTerms() {
  $('ov-jlevel').addEventListener('click', (e) => {
    const b = e.target.closest('[data-term]');
    if (!b) return;
    playSfx('focus');
    explainTerm(b.dataset.term);
  });
}
