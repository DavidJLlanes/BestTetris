import { pushOverlay } from '../../ui/overlays.js';

/** Abre la encrucijada pendiente sobre la tienda. */
export function openEvent() {
  pushOverlay('ov-fevent');
}
