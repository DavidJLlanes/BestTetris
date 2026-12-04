/**
 * Logros de Fortuna. Llegan con dos eventos: 'fortuna' (la partida cambia: ronda terminada,
 * compra, venta…; trae { kind, run, meta, won, final, guardian }) y 'fortunaPlay' (cada jugada,
 * trae { cascade }). Muchos abren talismanes y bolsas nuevas (ver src/fortuna/talismans y config/bolsas).
 */
import { RECIPES } from '../../fortuna/talismans/fusions.js';
import { masteryLevel } from '../../fortuna/mastery/masteryLevel.js';
import { startMods, startSize } from '../../fortuna/run/startDeck.js';
import { TALISMANS } from '../../fortuna/talismans/index.js';

const FUSED = new Set(RECIPES.map((r) => r.id));
const SHOP_TALISMANS = TALISMANS.filter((t) => !FUSED.has(t.id)).length; // los que salen en la tienda (sin fusiones)
const D = ({ data }) => data;
const stars = (c) => Object.values((D(c).meta || {}).mastery || {}).map((n) => masteryLevel(n)); // estrellas de cada talismán
const run = (c) => D(c).run;
const won = (c) => D(c).kind === 'round' && D(c).won;
const play = (c) => D(c).cascade;
const sala = (n) => (c) => !!run(c) && run(c).sala >= n && D(c).kind !== 'quit';
const bigPlay = (n) => (c) => play(c).total >= n;
const ON = ['fortuna'], PLAY = ['fortunaPlay'], RUNA = ['fortuna', 'fortunaRuna'];
const kind = (k) => (c) => D(c).kind === k;

export default [
  { id: 'f-round1', name: 'Primera fortuna', desc: 'Supera tu primera ronda de Fortuna', tier: 'bronze', icon: '✺', on: ON, test: won },
  { id: 'f-guardian', name: 'Cazaguardianes', desc: 'Vence a un guardián en Fortuna', tier: 'bronze', icon: '♜', on: ON, test: (c) => won(c) && !!D(c).guardian },
  { id: 'f-sala3', name: 'Tercera sala', desc: 'Llega a la sala 3 de Fortuna', tier: 'bronze', icon: '3', on: ON, test: sala(3) },
  { id: 'f-color', name: 'Vidriera', desc: 'Haz una línea de color: una fila entera de un solo color', tier: 'bronze', icon: '▤', on: PLAY, test: (c) => play(c).play.color },
  { id: 'f-spin', name: 'Último giro', desc: 'Haz una jugada con giro final', tier: 'bronze', icon: '↻', on: PLAY, test: (c) => play(c).play.spin },
  { id: 'f-10k', name: 'Diez mil', desc: 'Una sola jugada de 10.000 puntos en Fortuna', tier: 'bronze', icon: '×', on: PLAY, test: bigPlay(10000) },
  { id: 'f-trim', name: 'Bolsa ligera', desc: 'Deja tu bolsa con 6 piezas menos de las que trae (22 o menos en la clásica)', tier: 'bronze', icon: '−', on: ON, test: (c) => !!run(c) && run(c).deck.length <= Math.min(22, startSize(run(c)) - 6) },
  { id: 'f-sala5', name: 'Mitad del camino', desc: 'Llega a la sala 5 de Fortuna', tier: 'silver', icon: '5', on: ON, test: sala(5) },
  { id: 'f-clean', name: 'Tabla rasa', desc: 'Deja el tablero vacío en una jugada de Fortuna', tier: 'silver', icon: '□', on: PLAY, test: (c) => play(c).play.clean },
  { id: 'f-100k', name: 'Cien mil de golpe', desc: 'Una sola jugada de 100.000 puntos en Fortuna', tier: 'silver', icon: '×', on: PLAY, test: bigPlay(100000) },
  { id: 'f-rich', name: 'Hucha llena', desc: 'Junta 25 monedas a la vez en Fortuna (el desafío Derroche no cuenta)', tier: 'silver', icon: '●', on: ON, test: (c) => !!run(c) && run(c).coins >= 25 && run(c).challenge !== 'derroche' },
  { id: 'f-full', name: 'Coleccionista', desc: 'Llena todos los huecos de talismanes', tier: 'silver', icon: '◆', on: ON, test: (c) => !!run(c) && run(c).slots > 0 && run(c).talismans.length >= run(c).slots },
  { id: 'f-mods', name: 'Joyero', desc: 'Ten 6 piezas mejoradas en tu bolsa a la vez, sin contar las que ya traía la bolsa', tier: 'silver', icon: '◇', on: ON, test: (c) => !!run(c) && run(c).deck.filter((x) => x.mod).length - startMods(run(c)) >= 6 },
  { id: 'f-legend', name: 'Leyenda', desc: 'Consigue un talismán legendario', tier: 'silver', icon: '♛', on: ON, test: (c) => !!run(c) && run(c).talismans.some((t) => ['corona', 'eco', 'midas', 'vidriero', 'cometa', 'singularidad', 'gemelo', 'eternidad', 'oraculo', 'tesorero', 'cuerno', 'aurora', 'maestro'].includes(t.id)) },
  { id: 'f-win', name: 'Fortuna completa', desc: 'Vence a los 8 guardianes de Fortuna', tier: 'gold', icon: '✺', on: ON, test: (c) => !!D(c).final },
  { id: 'f-win-r3', name: 'Alto riesgo', desc: 'Completa Fortuna con riesgo 3 o más', tier: 'gold', icon: '⚠', on: ON, test: (c) => !!D(c).final && run(c).risk >= 3 },
  { id: 'f-1m', name: 'El millón', desc: 'Una sola jugada de 1.000.000 de puntos en Fortuna', tier: 'gold', icon: '×', on: PLAY, test: bigPlay(1000000) },
  { id: 'f-endless', name: 'Más allá', desc: 'Llega a la sala 10 de Fortuna (sin fin)', tier: 'gold', icon: '∞', on: ON, test: sala(10) },
  { id: 'f-runa', name: 'Primera runa', desc: 'Usa una runa en Fortuna', tier: 'bronze', icon: 'ᚱ', on: RUNA, test: (c) => kind('runa')(c) || !!D(c).id },
  { id: 'f-pack', name: 'Sobre sorpresa', desc: 'Quédate una carta de un sobre', tier: 'bronze', icon: '✉', on: ON, test: kind('pack') },
  { id: 'f-skip', name: 'Atajo', desc: 'Sáltate una ronda a cambio de su vale', tier: 'bronze', icon: '»', on: ON, test: kind('skip') },
  { id: 'f-skip3', name: 'Con prisa', desc: 'Sáltate 3 rondas en una misma partida', tier: 'silver', icon: '»', on: ON, test: (c) => !!run(c) && (run(c).stats.skips || 0) >= 3 },
  { id: 'f-runas6', name: 'Runista', desc: 'Usa 6 runas en una misma partida', tier: 'silver', icon: 'ᚱ', on: RUNA, test: (c) => !!run(c) && (run(c).stats.runas || 0) >= 6 },
  { id: 'f-steady', name: 'Pulso firme', desc: 'Vence a un guardián sin descartar ninguna pieza', tier: 'silver', icon: '✋', on: ON, test: (c) => won(c) && !!D(c).guardian && !!D(c).game && D(c).game.custom.discarded === 0 },
  { id: 'f-relic', name: 'Reliquia', desc: 'Compra una reliquia en la tienda de Fortuna', tier: 'bronze', icon: '♢', on: ON, test: (c) => !!run(c) && (run(c).stats.relics || 0) >= 1 },
  { id: 'f-seal', name: 'Lacrado', desc: 'Pon un sello a una pieza de tu bolsa', tier: 'bronze', icon: '◉', on: ON, test: (c) => !!run(c) && run(c).deck.some((x) => x.seal) },
  { id: 'f-copy', name: 'Reflejo', desc: 'Un talismán copia el efecto de otro en una jugada', tier: 'bronze', icon: '⧉', on: PLAY, test: (c) => play(c).steps.some((s) => s.id === 'espejo' || s.id === 'gemelo') },
  { id: 'f-again', name: 'Otra vez', desc: 'Un talismán se activa dos veces en la misma jugada', tier: 'silver', icon: '↺', on: PLAY, test: (c) => play(c).steps.some((s) => /otra vez/.test(s.label)) },
  { id: 'f-broken', name: 'Cristal roto', desc: 'Se te rompe la Copa de cristal', tier: 'silver', icon: '✕', on: ON, test: (c) => (D(c).broken || []).includes('copa') },
  { id: 'f-seal4', name: 'Notario', desc: 'Ten 4 piezas selladas en tu bolsa a la vez', tier: 'silver', icon: '◉', on: ON, test: (c) => !!run(c) && run(c).deck.filter((x) => x.seal).length >= 4 },
  { id: 'f-relic4', name: 'Relicario', desc: 'Junta 4 reliquias en una misma partida', tier: 'gold', icon: '♢', on: ON, test: (c) => !!run(c) && (run(c).relics || []).length >= 4 },
  { id: 'f-coll25', name: 'Coleccionista de talismanes', desc: 'Lleva 25 talismanes distintos a lo largo de tus partidas', tier: 'silver', icon: '◆', on: ON, test: (c) => ((D(c).meta || {}).used || []).length >= 25 },
  { id: 'f-guards', name: 'Domador', desc: 'Vence a 16 guardianes distintos de Fortuna', tier: 'gold', icon: '♜', on: ON, test: (c) => ((D(c).meta || {}).beaten || []).length >= 16 },
  { id: 'f-edition', name: 'Edición especial', desc: 'Consigue un talismán con edición (brillante, holográfica, polícroma o negativa)', tier: 'bronze', icon: '✦', on: ON, test: (c) => !!run(c) && run(c).talismans.some((t) => t.ed) },
  { id: 'f-poly', name: 'Polícromo', desc: 'Consigue un talismán de edición polícroma', tier: 'silver', icon: '✦', on: ON, test: (c) => !!run(c) && run(c).talismans.some((t) => t.ed === 'policroma') },
  { id: 'f-chall', name: 'Retado', desc: 'Completa un desafío de Fortuna', tier: 'silver', icon: '⚑', on: ON, test: (c) => !!D(c).final && !!run(c).challenge },
  { id: 'f-negative', name: 'En negativo', desc: 'Consigue un talismán de edición negativa', tier: 'gold', icon: '◐', on: ON, test: (c) => !!run(c) && run(c).talismans.some((t) => t.ed === 'negativa') },
  { id: 'f-coll50', name: 'Gran colección', desc: 'Lleva 50 talismanes distintos a lo largo de tus partidas', tier: 'gold', icon: '◆', on: ON, test: (c) => ((D(c).meta || {}).used || []).length >= 50 },
  { id: 'f-arcane', name: 'Arcano', desc: 'Usa una runa arcana', tier: 'bronze', icon: '✧', on: ON, test: (c) => !!run(c) && (run(c).stats.arcane || 0) >= 1 },
  { id: 'f-soul', name: 'Alma legendaria', desc: 'Crea un talismán legendario con la runa Alma', tier: 'silver', icon: '♛', on: ON, test: (c) => !!run(c) && (run(c).stats.souls || 0) >= 1 },
  { id: 'f-arcane5', name: 'Hechicero', desc: 'Usa 5 runas arcanas en una misma partida', tier: 'gold', icon: '✧', on: ON, test: (c) => !!run(c) && (run(c).stats.arcane || 0) >= 5 },
  { id: 'f-grand', name: 'Gigantomaquia', desc: 'Vence a un gran guardián', tier: 'gold', icon: '♜', on: ON, test: (c) => won(c) && !!D(c).guardian && ['coloso', 'tormenta', 'vacio', 'corona', 'eclipse'].includes(D(c).guardian) },
  { id: 'f-runs10', name: 'Habitual', desc: 'Juega 10 partidas de Fortuna', tier: 'bronze', icon: '✺', on: ON, test: (c) => ((D(c).meta || {}).runs || 0) >= 10 },
  { id: 'f-eternal', name: 'Para siempre', desc: 'Lleva 2 talismanes eternos a la vez', tier: 'silver', icon: '∞', on: ON, test: (c) => !!run(c) && run(c).talismans.filter((t) => t.stk === 'eterno').length >= 2 },
  { id: 'f-runs50', name: 'Veterano', desc: 'Juega 50 partidas de Fortuna', tier: 'gold', icon: '✺', on: ON, test: (c) => ((D(c).meta || {}).runs || 0) >= 50 },
  { id: 'f-rent', name: 'Inquilino', desc: 'Completa Fortuna llevando un talismán de alquiler', tier: 'gold', icon: '⌂', on: ON, test: (c) => !!D(c).final && run(c).talismans.some((t) => t.stk === 'alquiler') },
  { id: 'f-contract', name: 'Trato hecho', desc: 'Cumple el contrato de una ronda de Fortuna', tier: 'bronze', icon: '✍', on: ON, test: (c) => won(c) && !!run(c).contractStreak },
  { id: 'f-contract3', name: 'Sala impecable', desc: 'Cumple 3 contratos seguidos', tier: 'silver', icon: '✍', on: ON, test: (c) => won(c) && (run(c).contractStreak || 0) >= 3 },
  { id: 'f-contract9', name: 'Palabra de honor', desc: 'Cumple 9 contratos seguidos', tier: 'gold', icon: '✍', on: ON, test: (c) => won(c) && (run(c).contractStreak || 0) >= 9 },
  { id: 'f-contract25', name: 'Contratista', desc: 'Cumple 25 contratos en Fortuna', tier: 'gold', icon: '✍', on: ON, test: (c) => ((D(c).meta || {}).contracts || 0) >= 25 },
  { id: 'f-contractall', name: 'Todo en regla', desc: 'Cumple los 10 tipos de contrato', tier: 'gold', icon: '✍', on: ON, test: (c) => ((D(c).meta || {}).contractKinds || []).length >= 10 },
  { id: 'f-master1', name: 'Aprendiz', desc: 'Gana la primera estrella de maestría con un talismán (5 rondas ganadas con él)', tier: 'bronze', icon: '★', on: ON, test: (c) => stars(c).some((n) => n >= 1) },
  { id: 'f-master10', name: 'Oficial', desc: 'Ten 10 talismanes con al menos una estrella de maestría', tier: 'silver', icon: '★', on: ON, test: (c) => stars(c).filter((n) => n >= 1).length >= 10 },
  { id: 'f-master3', name: 'Maestro artesano', desc: 'Lleva un talismán a las 3 estrellas de maestría (40 rondas ganadas con él)', tier: 'gold', icon: '★', on: ON, test: (c) => stars(c).some((n) => n >= 3) },
  { id: 'f-stars30', name: 'Cielo estrellado', desc: 'Reúne 30 estrellas de maestría entre todos tus talismanes', tier: 'gold', icon: '✶', on: ON, test: (c) => stars(c).reduce((a, n) => a + n, 0) >= 30 },
  { id: 'f-master5x3', name: 'Gremio de maestros', desc: 'Lleva 5 talismanes a las 3 estrellas de maestría', tier: 'prism', icon: '✶', on: ON, test: (c) => stars(c).filter((n) => n >= 3).length >= 5 },
  { id: 'f-fuse', name: 'Aleación', desc: 'Funde dos talismanes en uno en la tienda de Fortuna', tier: 'bronze', icon: '⚭', on: ON, test: kind('fuse') },
  { id: 'f-fuse2', name: 'Doble forja', desc: 'Haz dos fusiones en la misma partida de Fortuna', tier: 'silver', icon: '⚭', on: ON, test: (c) => kind('fuse')(c) && (run(c).fusions || 0) >= 2 },
  { id: 'f-fuse5', name: 'Alquimista', desc: 'Descubre 5 fusiones distintas', tier: 'gold', icon: '⚗', on: ON, test: (c) => ((D(c).meta || {}).fused || []).length >= 5 },
  { id: 'f-fuseall', name: 'Piedra filosofal', desc: 'Descubre las 10 fusiones', tier: 'prism', icon: '⚗', on: ON, test: (c) => ((D(c).meta || {}).fused || []).length >= 10 },
  { id: 'f-fusewin', name: 'Obra maestra', desc: 'Completa Fortuna llevando un talismán fundido', tier: 'gold', icon: '⚭', on: ON, test: (c) => !!D(c).final && (run(c).talismans || []).some((t) => FUSED.has(t.id)) },
  { id: 'f-event', name: 'Cruce de caminos', desc: 'Toma un camino en una encrucijada de Fortuna', tier: 'bronze', icon: '✣', on: ON, test: (c) => kind('event')(c) && D(c).opt >= 0 },
  { id: 'f-pact', name: 'Firmado', desc: 'Firma el pacto en la sombra', tier: 'silver', icon: '✒', on: ON, test: (c) => kind('event')(c) && D(c).event === 'pacto' && D(c).opt === 0 },
  { id: 'f-gamble', name: 'Cara o cruz', desc: 'Planta cara al ladrón de caminos y gana', tier: 'silver', icon: '⚄', on: ON, test: (c) => kind('event')(c) && !!D(c).gambleWon },
  { id: 'f-events25', name: 'Trotamundos', desc: 'Cruza 25 encrucijadas en Fortuna', tier: 'gold', icon: '✣', on: ON, test: (c) => ((D(c).meta || {}).events || 0) >= 25 },
  { id: 'f-eventall', name: 'Mapa completo', desc: 'Conoce las 10 encrucijadas de Fortuna', tier: 'gold', icon: '✣', on: ON, test: (c) => ((D(c).meta || {}).eventsSeen || []).length >= 10 },
  { id: 'f-daily', name: 'Cita diaria', desc: 'Juega la Fortuna del día', tier: 'bronze', icon: '☀', on: ON, test: (c) => kind('start')(c) && !!run(c).daily },
  { id: 'f-share', name: 'Te reto', desc: 'Comparte el resultado de una partida de Fortuna', tier: 'bronze', icon: '↗', on: ON, test: kind('share') },
  { id: 'f-seed', name: 'Partida retada', desc: 'Juega una partida con el código de reto de otra persona', tier: 'bronze', icon: '⚔', on: ON, test: (c) => kind('start')(c) && !!run(c).seeded },
  { id: 'f-daily7', name: 'Una semana', desc: 'Juega la Fortuna del día 7 días seguidos', tier: 'gold', icon: '☀', on: ON, test: (c) => ((D(c).meta || {}).dailyStreak || 0) >= 7 },
  { id: 'f-dailywin', name: 'Día perfecto', desc: 'Completa la Fortuna del día', tier: 'gold', icon: '☀', on: ON, test: (c) => !!D(c).final && !!run(c).daily },
  { id: 'f-win-r5', name: 'Sin red', desc: 'Completa Fortuna con riesgo 5', tier: 'prism', icon: '⚠', on: ON, test: (c) => !!D(c).final && run(c).risk >= 5 },
  { id: 'f-bolsas', name: 'Maestro de la fortuna', desc: 'Completa Fortuna con 3 bolsas distintas', tier: 'prism', icon: '✺', on: ON, test: (c) => Object.keys((D(c).meta || {}).winsByBolsa || {}).length >= 3 },
  { id: 'f-win-r8', name: 'Riesgo máximo', desc: 'Completa Fortuna con riesgo 8', tier: 'prism', icon: '⚠', on: ON, test: (c) => !!D(c).final && run(c).risk >= 8 },
  { id: 'f-collall', name: 'Todos los talismanes', desc: `Lleva alguna vez los ${SHOP_TALISMANS} talismanes de la tienda de Fortuna`, tier: 'prism', icon: '◆', on: ON, test: (c) => ((D(c).meta || {}).used || []).filter((id) => !FUSED.has(id)).length >= SHOP_TALISMANS },
  { id: 'f-10m', name: 'Diez millones', desc: 'Una sola jugada de 10.000.000 de puntos en Fortuna', tier: 'prism', icon: '×', on: PLAY, test: bigPlay(10000000) },
  { id: 'f-sala15', name: 'Infinito', desc: 'Llega a la sala 15 de Fortuna (sin fin)', tier: 'prism', icon: '∞', on: ON, test: sala(15) },
  { id: 'f-challall', name: 'Sin excusas', desc: 'Completa los 6 desafíos de Fortuna', tier: 'prism', icon: '⚑', on: ON, test: (c) => ((D(c).meta || {}).challenges || []).length >= 6 },
  { id: 'f-grand5', name: 'Matagigantes', desc: 'Vence a los 5 grandes guardianes', tier: 'prism', icon: '♜', on: ON, test: (c) => ['coloso', 'tormenta', 'vacio', 'corona', 'eclipse'].every((g) => ((D(c).meta || {}).beaten || []).includes(g)) },
  { id: 'f-allbolsas', name: 'Todas las bolsas', desc: 'Completa Fortuna con las 9 bolsas', tier: 'prism', icon: '✺', on: ON, test: (c) => Object.keys((D(c).meta || {}).winsByBolsa || {}).length >= 9 },
];
