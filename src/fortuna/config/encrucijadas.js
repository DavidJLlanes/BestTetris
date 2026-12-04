import * as fx from '../encrucijadas/effects.js';
import { EDICIONES } from './ediciones.js';
import { talismanById } from '../talismans/index.js';
import { runPick } from '../run/runRandom.js';
import { noTalismans } from '../run/noTalismans.js';

const PIECE = { I: 'barra', O: 'cuadrado', T: 'T', S: 'S', Z: 'Z', J: 'J', L: 'L' };

/**
 * Encrucijadas: tras vencer a cada guardián te sale una, con dos caminos (o seguir de largo).
 * can(run) dice si el camino se puede tomar; go(run) lo aplica y devuelve lo que pasó.
 */
export const ENCRUCIJADAS = [
  { id: 'fuente', name: 'Fuente de los deseos', desc: 'Una fuente de agua clara. Dicen que escucha a quien paga.', icon: 'breath', color: '#46e6ff', opts: [
    { label: 'Lanzar 5 monedas', desc: 'Sube un nivel 3 jugadas al azar', can: (r) => r.coins >= 5, go: (r) => { r.coins -= 5; fx.levelUp(r, 3); return 'Tres jugadas suben un nivel.'; } },
    { label: 'Llenar el bolsillo', desc: '+4 monedas', go: (r) => { r.coins += 4; return 'Te llevas 4 monedas del fondo.'; } }] },
  { id: 'pacto', name: 'Pacto en la sombra', desc: 'Una voz ofrece poder a cambio de que la próxima sala sea más dura.', icon: 'eye', color: '#c07bff', opts: [
    { label: 'Firmar el pacto', desc: '+1 hueco de talismán para siempre; la próxima sala pide ×1,4', can: (r) => !noTalismans(r), go: (r) => { r.slots++; r.curse = { sala: r.sala + 1, x: 1.4 }; return 'Tienes un hueco más. La próxima sala pide ×1,4.'; } },
    { label: 'Un trato pequeño', desc: '+6 monedas; la próxima sala pide ×1,15', go: (r) => { r.coins += 6; r.curse = { sala: r.sala + 1, x: 1.15 }; return '+6 monedas. La próxima sala pide ×1,15.'; } }] },
  { id: 'forja', name: 'La forja', desc: 'Un yunque al rojo vivo y un herrero que no hace preguntas.', icon: 'hammer', color: '#ff7a5c', opts: [
    { label: 'Templar (6 monedas)', desc: 'Un talismán sin edición se vuelve Brillante u Holográfico', can: (r) => r.coins >= 6 && fx.plainEd(r).length > 0, go: (r) => { r.coins -= 6; const t = runPick(r, fx.plainEd(r)); t.ed = runPick(r, ['brillante', 'brillante', 'holo']); return `${talismanById(t.id).name} sale ${EDICIONES[t.ed].name.toLowerCase()}.`; } },
    { label: 'Fundir', desc: 'Pierdes un talismán al azar (no eterno) y ganas 9 monedas', can: (r) => fx.loose(r).length > 0, go: (r) => { const n = fx.loseTalisman(r); r.coins += 9; return `Fundes ${n}: +9 monedas.`; } }] },
  { id: 'vivero', name: 'Vivero de cristal', desc: 'Piezas que brillan como si estuvieran vivas.', icon: 'glass', color: '#bff3ff', opts: [
    { label: 'Cristalizar', desc: '2 piezas sin mejora se vuelven de cristal', go: (r) => `${fx.modCards(r, 'cristal', 2)} piezas ahora son de cristal.` },
    { label: 'Dorar', desc: '1 pieza sin mejora se vuelve de oro', go: (r) => (fx.modCards(r, 'oro', 1) ? 'Una pieza ahora es de oro.' : 'No quedaba ninguna pieza sin mejora.') }] },
  { id: 'escriba', name: 'El escriba', desc: 'Lacre caliente y una pluma que nunca se equivoca.', icon: 'feather', color: '#b06bff', opts: [
    { label: 'Sello violeta', desc: 'Una pieza sin sello recibe un sello violeta', go: (r) => (fx.sealCards(r, 'violeta', 1) ? 'Una pieza lleva ahora sello violeta.' : 'Todas tus piezas ya tenían sello.') },
    { label: 'Sellos dorados', desc: '2 piezas sin sello reciben un sello dorado', go: (r) => `${fx.sealCards(r, 'dorado', 2)} piezas llevan ahora sello dorado.` }] },
  { id: 'ladron', name: 'Ladrón de caminos', desc: 'Alguien te corta el paso con una sonrisa.', icon: 'miser', color: '#ff4f6a', opts: [
    { label: 'Pagar el peaje', desc: 'Pierdes la mitad de tus monedas', go: (r) => { const k = Math.floor(r.coins / 2); r.coins -= k; return `Pagas ${k} monedas y sigues tu camino.`; } },
    { label: 'Plantar cara', desc: 'Mitad y mitad: +12 monedas, o pierdes un talismán', gamble: true, go: (r) => { if (fx.coinFlip(r)) { r.coins += 12; r.gambleWon = true; return '¡Huye! Te deja 12 monedas.'; } const n = fx.loseTalisman(r); return n ? `Se lleva ${n}.` : 'No tenías nada que robar.'; } }] },
  { id: 'oraculo', name: 'El oráculo', desc: 'Lee el humo y te da lo que verá en él.', icon: 'moon', color: '#a98bff', opts: [
    { label: 'Escuchar', desc: '2 runas al azar (si te caben)', can: (r) => fx.runaRoom(r) > 0, go: (r) => `Recibes ${fx.addRunas(r, 2)} runa(s).` },
    { label: 'Pagar 8 monedas', desc: 'Una runa arcana', can: (r) => r.coins >= 8 && fx.runaRoom(r) > 0, go: (r) => { r.coins -= 8; fx.addRunas(r, 1, true); return 'Recibes una runa arcana.'; } }] },
  { id: 'poda', name: 'La poda', desc: 'Una bolsa más pequeña trae antes lo que buscas.', icon: 'rubble', color: '#5cff9d', opts: [
    { label: 'Podar', desc: 'Quitas 3 piezas sin mejora ni sello de la bolsa', go: (r) => `Quitas ${fx.prune(r, 3)} piezas de la bolsa.` },
    { label: 'Injertar', desc: '2 copias brillantes de una pieza al azar', go: (r) => `Ganas 2 ${PIECE[fx.addCopies(r, 2, 'brillo')]} con brillo.` }] },
  { id: 'reloj', name: 'Reloj de arena', desc: 'El tiempo se compra y se vende aquí.', icon: 'hourglass', color: '#ffd34f', opts: [
    { label: 'Comprar tiempo (10)', desc: '+2 piezas en cada ronda para siempre', can: (r) => r.coins >= 10, go: (r) => { r.coins -= 10; r.piecesDelta += 2; return 'Tendrás 2 piezas más en cada ronda.'; } },
    { label: 'Vender tiempo', desc: '+12 monedas; 2 piezas menos en cada ronda', go: (r) => { r.coins += 12; r.piecesDelta -= 2; return '+12 monedas, y 2 piezas menos por ronda.'; } }] },
  { id: 'mercader', name: 'Mercader errante', desc: 'Lleva a la espalda cosas que no se ven en ninguna tienda.', icon: 'collector', color: '#ffb13d', opts: [
    { label: 'Reliquia (12 monedas)', desc: 'Una reliquia al azar que no tengas', can: (r) => r.coins >= 12, go: (r) => { const n = fx.newRelic(r); if (n) r.coins -= 12; return n ? `Te llevas ${n}.` : 'No le queda nada que no tengas.'; } },
    { label: 'Vender runas', desc: '4 monedas por cada runa que tengas', can: (r) => (r.runas || []).length > 0, go: (r) => { const k = r.runas.length; r.coins += 4 * k; r.runas = []; return `Vendes ${k} runa(s): +${4 * k} monedas.`; } }] },
];

export const encrucijadaById = (id) => ENCRUCIJADAS.find((e) => e.id === id);
