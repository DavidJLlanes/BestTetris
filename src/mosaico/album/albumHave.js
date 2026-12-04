import { getMosaico } from '../store/mosaicoStore.js';

/** Cromos conseguidos del álbum de un mes (un contador que solo crece). */
export const albumHave = (key) => ((getMosaico().album || {})[key] || 0);
