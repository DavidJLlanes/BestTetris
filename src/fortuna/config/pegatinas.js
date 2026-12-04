/**
 * Pegatinas de los riesgos altos: talismanes de la tienda con una condición. minRisk: desde qué
 * riesgo pueden salir; odds: probabilidad de que un talismán de la tienda la lleve.
 */
export const PEGATINAS = {
  eterno: { name: 'Eterno', desc: 'No se puede vender ni destruir', minRisk: 4, odds: 0.3, color: '#9fe8ff' },
  efimero: { name: 'Efímero', desc: 'Se gasta tras 5 rondas ganadas', minRisk: 6, odds: 0.3, color: '#ff9d4f', rounds: 5 },
  alquiler: { name: 'De alquiler', desc: 'Cuesta 1 moneda, pero pagas 3 al ganar cada ronda', minRisk: 8, odds: 0.3, color: '#ffd34f', fee: 3 },
};
