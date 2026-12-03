import { hasPerk } from '../../sync/hasPerk.js';

/** ¿Está abierto este riesgo? El 1 siempre; cada uno se abre ganando con el anterior. */
export const riskOpen = (n, meta) => n <= (meta.maxRisk || 1) || hasPerk('todosLosModos');
