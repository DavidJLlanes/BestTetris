import { dailyStatus } from '../../daily/dailyStatus.js';

const FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c1 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2.2 1-3.6 2.2-4.6.2 1.7 1 2.6 2 2.9-.6-3.3-.2-6.4.8-8.8z" fill="currentColor"/></svg>';

/** «4 de diciembre» a partir de 'AAAA-MM-DD'. */
export function dayName(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
}

/** Racha de días para la cabecera de la ficha. */
export function dailyBadge() {
  const s = dailyStatus();
  return s.streak ? `<span class="md-streak">${FLAME}<b>${s.streak}</b><small>${s.streak === 1 ? 'día' : 'días'}</small></span>` : '';
}

/** Qué da el reto de hoy. */
export function dailyRule() {
  return dailyStatus().done
    ? 'Ya lo has ganado hoy: puedes repetirlo, pero el premio es una vez al día. Mañana, otro.'
    : 'Gánalo para llevarte monedas (más cuantos más días seguidos) y un cromo del álbum del mes.';
}
