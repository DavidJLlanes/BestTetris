import { RUNA_SLOTS } from '../runas/index.js';
import { DISCARDS, INTEREST_MAX } from '../config/balance.js';

/**
 * Reliquias: mejoras para toda la partida. La tienda ofrece una por sala (la misma en sus tres
 * tiendas hasta que la compres). apply cambia la partida al comprarla; las demás se miran con
 * hasRelic donde hacen efecto.
 */
export const RELIC_PRICE = 10;

export const RELIQUIAS = [
  { id: 'bolsillo', name: 'Bolsillo extra', desc: '+1 hueco de talismán', icon: 'pocket', color: '#ffd34f', apply: (run) => { run.slots++; } },
  { id: 'zurron', name: 'Zurrón rúnico', desc: '+1 hueco de runa', icon: 'moon', color: '#a98bff', apply: (run) => { run.runaSlots = (run.runaSlots || RUNA_SLOTS) + 1; } },
  { id: 'pulso', name: 'Mano rápida', desc: '+1 descarte en cada ronda', icon: 'feather', color: '#5cff9d', apply: (run) => { run.discards = (run.discards ?? DISCARDS) + 1; } },
  { id: 'hucha', name: 'Hucha de hierro', desc: 'Los intereses llegan 3 monedas más alto', icon: 'piggy', color: '#ffb13d', apply: (run) => { run.interestMax = (run.interestMax ?? INTEREST_MAX) + 3; } },
  { id: 'escaparate', name: 'Escaparate', desc: 'La tienda enseña 3 talismanes en vez de 2', icon: 'window', color: '#46e6ff' },
  { id: 'rebaja', name: 'Regateador', desc: 'Cambiar el escaparate cuesta 1 moneda menos', icon: 'coin', color: '#ffd34f' },
  { id: 'paciencia', name: 'Reloj de arena', desc: '+3 piezas en cada ronda', icon: 'hourglass', color: '#46e6ff' },
  { id: 'lente', name: 'Lente prismática', desc: 'Los prismas suben 2 niveles en vez de 1', icon: 'lens', color: '#c07bff' },
  { id: 'sobrecito', name: 'Sobre grande', desc: 'Los sobres traen 4 cartas en vez de 3', icon: 'jewel', color: '#ff5fdc' },
  { id: 'cliente', name: 'Cliente fiel', desc: 'Los talismanes cuestan 1 moneda menos', icon: 'collector', color: '#ff9d4f' },
];

export const relicById = (id) => RELIQUIAS.find((r) => r.id === id);
