import { custom } from './state.js';

/** Espacio: lo que ocupa la música propia y lo que aún deja usar el navegador (si lo dice). */
export async function customUsage() {
  let used = 0;
  custom.byId.forEach((c) => { used += c.size || 0; });
  let free = null;
  try { const e = await navigator.storage.estimate(); if (e && e.quota) free = Math.max(0, e.quota - (e.usage || 0)); } catch { /* sin dato */ }
  return { used, free, count: custom.byId.size };
}
