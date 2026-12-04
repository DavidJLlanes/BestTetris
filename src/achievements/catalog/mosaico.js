/**
 * Logros de Mosaico. Llegan con dos eventos: 'mosaico' (fin de partida: { kind, mz, stars, won,
 * boosts, save } o cambios del progreso: { kind: 'light' | 'shop' | 'album', save }) y 'mosaicoPlay'
 * (cada pieza o potenciador: { r, mz }). `save` es el progreso guardado de Mosaico.
 */
import { LEVELS_PER_BARRIO } from '../../mosaico/config/barrios.js';
import { VENUES } from '../../mosaico/config/venues.js';
import { ALBUM_SIZE } from '../../mosaico/config/album.js';

const D = ({ data }) => data;
const save = (c) => D(c).save || {};
const game = (c) => D(c).mz;
const r = (c) => D(c).r || {};
const stars = (c) => Object.values(save(c).levels || {}).reduce((a, s) => a + s, 0);
const beat = (n) => (c) => (save(c).levels || {})[n] > 0;
const lit = (c) => Object.values(save(c).venues || {}).map((v) => Object.keys(v).length);
const won = (c) => D(c).kind !== 'free' && !!D(c).won;
const fullBarrio = (c) => Array.from({ length: 12 }, (_, b) => b).some((b) => Array.from({ length: LEVELS_PER_BARRIO }, (_, i) => (save(c).levels || {})[b * LEVELS_PER_BARRIO + i + 1] === 3).every(Boolean));
const END = ['mosaico'], PLAY = ['mosaicoPlay'], ANY = ['mosaico', 'mosaicoPlay'];

export default [
  { id: 'm-first', name: 'Primera tesela', desc: 'Supera el primer nivel de Mosaico', tier: 'bronze', icon: '▦', on: END, test: beat(1) },
  { id: 'm-double', name: 'Cruce', desc: 'Limpia 2 líneas con una sola pieza en Mosaico', tier: 'bronze', icon: '✚', on: PLAY, test: (c) => r(c).n >= 2 },
  { id: 'm-combo3', name: 'En racha', desc: 'Encadena un combo de ×3 en Mosaico', tier: 'bronze', icon: '×', on: PLAY, test: (c) => r(c).combo >= 3 },
  { id: 'm-gem', name: 'Buscagemas', desc: 'Recoge tu primera gema en Mosaico', tier: 'bronze', icon: '◆', on: PLAY, test: (c) => (game(c) || {}).gems > 0 },
  { id: 'm-ice', name: 'Rompehielos', desc: 'Rompe un bloque de hielo en Mosaico', tier: 'bronze', icon: '❄', on: PLAY, test: (c) => (game(c) || {}).iceBroken > 0 },
  { id: 'm-lock', name: 'Cerrajero', desc: 'Abre un candado en Mosaico', tier: 'bronze', icon: '🔓', on: PLAY, test: (c) => (game(c) || {}).locksBroken > 0 },
  { id: 'm-bomb', name: 'Artificiero', desc: 'Desactiva una bomba en Mosaico', tier: 'bronze', icon: '✸', on: PLAY, test: (c) => (game(c) || {}).defused > 0 },
  { id: 'm-boost', name: 'Una ayudita', desc: 'Usa tu primer potenciador en Mosaico', tier: 'bronze', icon: '⚒', on: PLAY, test: (c) => !!r(c).id },
  { id: 'm-light', name: 'Primera luz', desc: 'Enciende un local de la Ciudad Neón', tier: 'bronze', icon: '💡', on: END, test: (c) => lit(c).some((n) => n > 0) },
  { id: 'm-daily', name: 'Buenos días', desc: 'Gana un reto del día de Mosaico', tier: 'bronze', icon: '☀', on: END, test: (c) => (save(c).dailyWins || 0) >= 1 },
  { id: 'm-card', name: 'Primer cromo', desc: 'Consigue un cromo del álbum de Mosaico', tier: 'bronze', icon: '▯', on: END, test: (c) => Object.values(save(c).album || {}).some((n) => n > 0) },
  { id: 'm-boss1', name: 'Jefe del muelle', desc: 'Vence al jefe del primer barrio de Mosaico (nivel 25)', tier: 'silver', icon: '♛', on: END, test: beat(25) },
  { id: 'm-perfect', name: 'Lienzo en blanco', desc: 'Deja el tablero vacío en Mosaico', tier: 'silver', icon: '□', on: PLAY, test: (c) => !!r(c).perfect },
  { id: 'm-triple', name: 'Tres de golpe', desc: 'Limpia 3 líneas con una sola pieza en Mosaico', tier: 'silver', icon: '≡', on: PLAY, test: (c) => r(c).n >= 3 },
  { id: 'm-combo6', name: 'Cadena', desc: 'Encadena un combo de ×6 en Mosaico', tier: 'silver', icon: '×', on: PLAY, test: (c) => r(c).combo >= 6 },
  { id: 'm-free5k', name: 'Cinco mil', desc: 'Haz 5.000 puntos en una partida libre de Mosaico', tier: 'silver', icon: '5', on: ANY, test: (c) => !!game(c) && game(c).budget === 0 && game(c).score >= 5000 },
  { id: 'm-stars100', name: 'Cien estrellas', desc: 'Junta 100 estrellas en la Ciudad Neón', tier: 'silver', icon: '★', on: END, test: (c) => stars(c) >= 100 },
  { id: 'm-bright', name: 'Barrio brillante', desc: 'Enciende los 5 locales de un barrio', tier: 'silver', icon: '✦', on: END, test: (c) => lit(c).some((n) => n >= VENUES.length) },
  { id: 'm-daily7', name: 'Una semana entera', desc: 'Gana el reto del día de Mosaico 7 días seguidos', tier: 'silver', icon: '☀', on: END, test: (c) => (save(c).dailyBestStreak || 0) >= 7 },
  { id: 'm-3stars', name: 'Barrio de oro', desc: 'Consigue 3 estrellas en los 25 niveles de un barrio', tier: 'silver', icon: '★', on: END, test: fullBarrio },
  { id: 'm-level100', name: 'Centenario', desc: 'Supera el nivel 100 de Mosaico', tier: 'silver', icon: '100', on: END, test: beat(100) },
  { id: 'm-level200', name: 'Ciudad Alta a la vista', desc: 'Supera el nivel 200 de Mosaico', tier: 'gold', icon: '200', on: END, test: beat(200) },
  { id: 'm-free20k', name: 'Veinte mil', desc: 'Haz 20.000 puntos en una partida libre de Mosaico', tier: 'gold', icon: '20', on: ANY, test: (c) => !!game(c) && game(c).budget === 0 && game(c).score >= 20000 },
  { id: 'm-combo10', name: 'Reacción en cadena', desc: 'Encadena un combo de ×10 en Mosaico', tier: 'gold', icon: '×', on: PLAY, test: (c) => r(c).combo >= 10 },
  { id: 'm-quad', name: 'Cuatro de golpe', desc: 'Limpia 4 líneas con una sola pieza en Mosaico', tier: 'gold', icon: '#', on: PLAY, test: (c) => r(c).n >= 4 },
  { id: 'm-album', name: 'Álbum completo', desc: `Completa los ${ALBUM_SIZE} cromos del álbum de un mes`, tier: 'gold', icon: '▤', on: END, test: (c) => Object.values(save(c).album || {}).some((n) => n >= ALBUM_SIZE) },
  { id: 'm-stars450', name: 'Constelación', desc: 'Junta 450 estrellas en la Ciudad Neón', tier: 'gold', icon: '★', on: END, test: (c) => stars(c) >= 450 },
  { id: 'm-pure', name: 'A pulso', desc: 'Vence al jefe de un barrio del 6 en adelante sin usar potenciadores', tier: 'gold', icon: '✊', on: END, test: (c) => won(c) && D(c).kind === 'level' && !!D(c).boss && D(c).barrio >= 5 && !D(c).boosts },
  { id: 'm-city', name: 'Corona de luz', desc: 'Supera los 300 niveles de la Ciudad Neón', tier: 'prism', icon: '♛', on: END, test: beat(300) },
  { id: 'm-allstars', name: 'Firmamento', desc: 'Consigue las 900 estrellas de la Ciudad Neón', tier: 'prism', icon: '★', on: END, test: (c) => stars(c) >= 900 },
  { id: 'm-alllit', name: 'Ciudad encendida', desc: 'Enciende los 60 locales de la Ciudad Neón', tier: 'prism', icon: '✦', on: END, test: (c) => lit(c).reduce((a, n) => a + n, 0) >= 60 },
];
