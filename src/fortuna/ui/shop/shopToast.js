import { $ } from '../../../util/dom.js';

let timer = 0;

/** Aviso corto en la tienda (por qué no se puede comprar, lo vendido…), en la línea bajo tus talismanes. */
export function shopToast(text) {
  const el = $('fh-sell-note');
  el.textContent = text;
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('flash'), 2400);
}
