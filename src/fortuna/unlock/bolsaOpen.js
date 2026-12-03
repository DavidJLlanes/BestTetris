import { getUnlocked } from '../../storage/achievements.js';
import { hasPerk } from '../../sync/hasPerk.js';

/** ¿Se puede empezar con esta bolsa? Las que piden trofeo se abren al conseguirlo (o con la cuenta con todo abierto). */
export const bolsaOpen = (b, achievements = getUnlocked()) => !b.unlock || !!achievements[b.unlock] || hasPerk('todosLosModos');
