import { VENUES } from '../config/venues.js';
import { venueLit } from './venueLit.js';

/** Locales encendidos en el barrio b (0 a 5). */
export const barrioLit = (b) => VENUES.filter((_, k) => venueLit(b, k)).length;
