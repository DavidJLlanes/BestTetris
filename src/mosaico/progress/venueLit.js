import { getMosaico } from '../store/mosaicoStore.js';

/** ¿Está encendido el local k del barrio b? */
export const venueLit = (b, k) => !!(((getMosaico().venues || {})[b] || {})[k]);
