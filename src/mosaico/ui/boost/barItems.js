import { BOOSTERS } from '../../config/boosters.js';
import { boostOpen } from '../../progress/boostOpen.js';
import { mz } from '../../flow/state.js';

/**
 * Botones de la barra: girar, los potenciadores abiertos que sirven en esta partida y el siguiente
 * por abrir (con candado), para que se vea qué viene.
 */
export function barItems() {
  const usable = BOOSTERS.filter((b) => !b.level || mz.kind === 'level');
  const open = usable.filter(boostOpen), next = usable.find((b) => !boostOpen(b));
  return [{ id: 'rotate', name: 'Girar' }, ...open, ...(next ? [{ ...next, locked: true }] : [])];
}
