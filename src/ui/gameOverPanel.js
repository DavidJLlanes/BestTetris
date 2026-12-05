import { $ } from '../util/dom.js';
import { formatTime } from '../util/formatTime.js';
import { formatNumber } from '../util/formatNumber.js';
import { renderXpGain } from './xpGain.js';
import { renderJourney } from './journeyResults.js';
import { countUp } from '../util/countUp.js';
import { reactOverMascot } from './mascot/overMascot.js';

/** Rellena la pantalla de fin de partida: cartel con la puntuación grande, datos y Pris. */
export function renderGameOver(g, isBest) {
  const mode = g.hooks;
  const goal = g.rules.goalLines || g.rules.timeLimit || mode.isComplete;
  $('over-title').textContent = goal ? (g.won ? `¡${mode.name} completado!` : `${mode.name}: inténtalo otra vez`) : 'Fin de la partida';
  $('over-mode').textContent = mode.name;
  setTimeout(() => countUp($('over-score'), g.score), 950); // cuando ya se ve la pantalla
  const rows = [
    ['Tiempo', formatTime(g.time, mode.record === 'time')],
    ['Líneas', g.lines],
  ];
  if (g.rules.levelUp) rows.push(['Nivel', g.level]);
  rows.push(['Piezas', g.stats.pieces], ['Prismas (4 líneas)', g.stats.quads], ['Giros-T', g.stats.tspins], ['Mejor combo', Math.max(0, g.stats.maxCombo)]);
  $('over-result').innerHTML = rows.map(([k, v], i) => `<span style="--i:${i}">${k}</span><b style="--i:${i}">${v}</b>`).join(''); // entran una tras otra
  $('over-best').hidden = !isBest;
  $('over-moment').textContent = isBest ? `Nueva marca en ${mode.name}: ${mode.record === 'time' ? formatTime(g.time, true) : `${formatNumber(g.score)} puntos`}. ¿Hasta dónde llegará la siguiente?`
    : goal && g.won ? `Objetivo cumplido en ${mode.name}: ${g.lines} líneas y ${g.stats.pieces} piezas colocadas.`
    : g.stats.quads > 0 ? `${g.stats.quads} ${g.stats.quads === 1 ? 'Prisma' : 'Prismas'} en esta partida. Busca otra limpieza de cuatro líneas.`
    : g.stats.maxCombo >= 3 ? `Tu mejor cadena fue de ×${g.stats.maxCombo}. Intenta alargarla en la próxima.`
    : goal ? `${g.lines} líneas completadas. El objetivo sigue ahí para el siguiente intento.`
    : `${g.stats.pieces} piezas colocadas y ${g.lines} líneas limpias. Tu siguiente marca empieza aquí.`;
  reactOverMascot(isBest);
  renderXpGain(g);
  renderJourney(g);
  const note = $('over-note');
  note.hidden = !g.stats.undos || mode.noRecord;
  note.textContent = `Deshiciste ${g.stats.undos} ${g.stats.undos === 1 ? 'vez' : 'veces'} (−${formatNumber(g.stats.undoPoints)} puntos): esta partida no cuenta para récords.`;
}
