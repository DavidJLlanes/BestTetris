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
