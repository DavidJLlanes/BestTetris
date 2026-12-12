/**
 * El dedo que manda en una zona táctil (tablero, bandeja de Mosaico…): uno solo a la vez, sin DOM
 * (se prueba aparte). Protege de que el control se quede muerto: si el navegador pierde el
 * pointerup o el pointercancel de un dedo (iOS al ir a segundo plano, un aviso del sistema, un gesto
 * del borde, un elemento que desaparece bajo el dedo…), el dedo viejo seguiría «ocupando» la zona y
 * se ignorarían todos los toques siguientes. Por eso un toque principal nuevo (isPrimary: el primer
 * dedo cuando no hay otro en la pantalla) siempre sustituye al que quedó colgado, igual que un dedo
 * cuyo toque es de otra partida (`owner`) o lleva más de `maxMs` sin moverse.
 */
export function createPointerSlot({ maxMs = 15000 } = {}) {
  let id = null, owner = null, last = 0;
  return {
    /** ¿Coge este pointerdown la zona? Si estaba ocupada por un dedo colgado, lo suelta antes. */
    claim(e, who = null) {
      if (id !== null && id !== e.pointerId && !e.isPrimary && owner === who && e.timeStamp - last < maxMs) return false;
      id = e.pointerId; owner = who; last = e.timeStamp;
      return true;
    },
    /** ¿Es este evento del dedo que manda? (y apunta que sigue vivo) */
    owns(e) {
      if (id === null || e.pointerId !== id) return false;
      last = e.timeStamp;
      return true;
    },
    /** Suelta la zona (al levantar o cancelar el dedo, al pausar, al salir de la app). */
    free() { id = null; owner = null; },
    get busy() { return id !== null; },
  };
}
