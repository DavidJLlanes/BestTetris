import { BOLSAS } from '../config/bolsas.js';
import { bolsaOpen } from '../unlock/bolsaOpen.js';
import { riskOpen } from '../unlock/riskOpen.js';

/**
 * Un código de reto solo vale con lo que ya tienes abierto (si no, un código saltaría la
 * progresión de riesgos y bolsas). Devuelve el motivo para el jugador, o null si se puede jugar.
 */
export function codeLocked(code, meta) {
  const b = BOLSAS[code.bi];
  if (!bolsaOpen(b)) return `Ese reto usa la bolsa ${b.name}, que aún no tienes.`;
  if (!riskOpen(code.risk, meta)) return `Ese reto es de riesgo ${code.risk}: gana con el riesgo ${code.risk - 1} para abrirlo.`;
  return null;
}
