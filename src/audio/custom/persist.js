/**
 * Pide al navegador que no borre la música propia cuando ande justo de espacio. Safari puede no
 * concederlo (y borra los datos de webs que no se abren en semanas): por eso se avisa en Ajustes.
 */
export async function askPersist() {
  try { return await navigator.storage.persist(); } catch { return false; }
}

/** ¿Está protegida? true, false o null si el navegador no lo dice. */
export async function isPersisted() {
  try { return await navigator.storage.persisted(); } catch { return null; }
}
