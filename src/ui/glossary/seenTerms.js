import { load, save } from '../../storage/store.js';

const KEY = 'termsSeen';
let seen = null;
const get = () => (seen ||= new Set(load(KEY, [])));

/** ¿Ya se le ha explicado este término al jugador? */
export const termSeen = (id) => get().has(id);

/** Apunta que el término ya se ha explicado (para no volver a enseñarlo solo). */
export function markTermSeen(id) {
  if (get().has(id)) return;
  get().add(id);
  save(KEY, [...get()], { silent: true });
}
