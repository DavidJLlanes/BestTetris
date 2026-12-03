import { TRACKS } from '../../../config/music/tracks/index.js';

/** Tarjeta final: restaurar la música original, con confirmación en el propio botón. */
export function restoreCard(count) {
  const card = document.createElement('section');
  card.className = 'mu-sec mm-restore';
  card.innerHTML = '<h4>Restaurar música original</h4><p class="mu-hint"></p><div class="mm-confirm"></div>';
  card.querySelector('p').textContent = count
    ? `Borra de este dispositivo tus ${count} ${count === 1 ? 'canción' : 'canciones'} y vuelven a sonar las ${TRACKS.length} originales.`
    : `Ahora suenan las ${TRACKS.length} originales. Si subes alguna tuya, aquí podrás volver a dejarlas todas como venían.`;
  const btn = document.createElement('button');
  btn.className = 'btn ghost mm-restore-btn';
  btn.dataset.act = 'restore';
  btn.textContent = 'Restaurar música original';
  btn.disabled = !count;
  card.querySelector('.mm-confirm').append(btn);
  return card;
}

/** Cambia el botón por «¿Seguro?» con Sí / Cancelar. */
export function askRestore(card) {
  const box = card.querySelector('.mm-confirm');
  box.innerHTML = '<span class="mm-sure">¿Borrar todas tus canciones?</span>';
  const yes = Object.assign(document.createElement('button'), { className: 'btn mm-yes', textContent: 'Sí, restaurar' });
  const no = Object.assign(document.createElement('button'), { className: 'btn ghost', textContent: 'Cancelar' });
  yes.dataset.act = 'restore-yes';
  no.dataset.act = 'restore-no';
  box.append(yes, no);
  no.focus({ preventScroll: true });
}
