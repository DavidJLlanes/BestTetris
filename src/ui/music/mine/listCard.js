import { CUSTOM_GUIDE } from '../../../config/music/customGuide.js';
import { allTracks } from '../../../audio/songs/index.js';
import { ICONS } from '../icons.js';
import { slotRow } from './slotRow.js';

/** Tarjeta de una lista: nombre, cuántas son tuyas, cómo deben ser, sus huecos y «Añadir canciones». */
export function listCard(list) {
  const tracks = allTracks().filter((t) => t.list === list.id);
  const mine = tracks.filter((t) => t.custom).length;
  const card = document.createElement('section');
  card.className = 'mu-sec mm-list';
  card.dataset.list = list.id;
  const head = document.createElement('header');
  head.className = 'mm-head';
  head.innerHTML = '<h4></h4><span class="mm-count"></span>';
  head.querySelector('h4').textContent = list.name;
  head.querySelector('.mm-count').textContent = `${mine} de ${tracks.length} tuyas`;
  head.querySelector('.mm-count').classList.toggle('has', mine > 0);
  const tip = document.createElement('p');
  tip.className = 'mu-hint mm-tip';
  tip.textContent = CUSTOM_GUIDE[list.id].tip;
  const slots = document.createElement('div');
  slots.className = 'mm-slots';
  slots.append(...tracks.map((t, i) => slotRow(t, i + 1)));
  const add = document.createElement('button');
  add.className = 'btn ghost mm-add';
  add.dataset.act = 'add';
  add.innerHTML = `${ICONS.upload}<span>Añadir canciones (hasta ${tracks.length})</span>`;
  const status = document.createElement('p');
  status.className = 'mm-status';
  status.setAttribute('aria-live', 'polite');
  card.append(head, tip, slots, add, status);
  return card;
}
