/** Sobres de la tienda: abres uno y eliges 1 de sus 3 cartas (o ninguna). */
export const SOBRES = {
  runas: { name: 'Sobre de runas', desc: 'Elige 1 de 3 runas', icon: 'moon', color: '#a98bff', price: 4 },
  talismanes: { name: 'Sobre de talismanes', desc: 'Elige 1 de 3 talismanes', icon: 'crown', color: '#ffd34f', price: 6 },
  prismas: { name: 'Sobre de prismas', desc: 'Elige 1 de 3 jugadas para subirla de nivel', icon: 'gem', color: '#46e6ff', price: 4 },
  arcano: { name: 'Sobre arcano', desc: 'Elige 1 de 2 runas arcanas: muy fuertes, con precio', icon: 'singularity', color: '#ff8bf0', price: 6, rare: true },
};
export const SOBRE_IDS = Object.keys(SOBRES);
/** El arcano sale menos: 1 de cada 6 sobres. */
export const SOBRE_POOL = ['runas', 'runas', 'talismanes', 'talismanes', 'prismas', 'arcano'];
export const RUNA_PRICE = 3;
