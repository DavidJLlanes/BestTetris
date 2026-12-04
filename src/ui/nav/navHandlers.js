/**
 * Pantallas con navegación propia (como el mapa del Viaje): registran aquí una función
 * (dirección) → true si la han resuelto ellas.
 */
const handlers = new Map();

export const registerNav = (overlayId, fn) => handlers.set(overlayId, fn);
export const navHandler = (overlayId) => handlers.get(overlayId);

/** Pestañas de una pantalla: LB/RB del mando (o Q/E) llaman a fn(±1). */
const tabs = new Map();
export const registerTabs = (overlayId, fn) => tabs.set(overlayId, fn);
export const tabHandler = (overlayId) => tabs.get(overlayId);

/** «Atrás» propio de una pantalla de un solo nivel (B, Esc o Start en la pausa de Mosaico): fn() → true si lo resolvió. */
const backs = new Map();
export const registerBack = (overlayId, fn) => backs.set(overlayId, fn);
export const backHandler = (overlayId) => backs.get(overlayId);
