import { boosterById } from '../../config/boosters.js';
import { dealTray } from '../deal/dealTray.js';
import { makePiece } from '../shapes/makePiece.js';
import { restoreSnap } from '../game/snapshot.js';
import { settleEnd } from '../game/settleEnd.js';
import { boostCells } from './boostCells.js';
import { smashCell } from './smashCell.js';

const MORE = 5;

/** Golpea unas casillas. null si no había nada que romper. */
function smash(game, cells) {
  const cleared = [], hits = [];
  cells.forEach((i) => { const r = smashCell(game, i); if (r && r.cleared) cleared.push(r.cleared); if (r && r.hit) hits.push(r.hit); });
  return cleared.length || hits.length ? { cleared, hits } : null;
}

/** Lo propio de cada potenciador. Devuelve lo ocurrido o null si no se puede usar ahora. */
function effect(game, b, arg) {
  if (b.aim) return smash(game, boostCells(game.size, b.aim, arg.x, arg.y));
  switch (b.id) {
    case 'shuffle': game.tray = []; dealTray(game); return {};
    case 'spin': game.spins += 3; return {};
    case 'wild': {
      const p = game.tray[arg.slot];
      if (!p || p.shape === 'uno') return null;
      game.tray[arg.slot] = { ...makePiece('uno'), color: p.color, gem: p.gem >= 0 ? 0 : -1 }; // la gema que traía se queda
      return {};
    }
    case 'undo': {
      const s = game.snap;
      if (!s) return null;
      restoreSnap(game, s);
      if (game.budget) game.piecesLeft--; // la pieza deshecha no se devuelve
      game.combo = 0; game.idle = 0; game.undos = (game.undos || 0) + 1;
      return {};
    }
    case 'more':
      if (!game.budget) return null;
      game.budget += MORE; game.piecesLeft += MORE; game.extra += MORE;
      if (game.tray.every((p) => !p)) dealTray(game);
      return {};
    default: return null;
  }
}

/**
 * Usa el potenciador `id` en la partida (arg: { x, y } para los de diana, { slot } para el comodín).
 * Después revisa si se ha ganado o si sigue sin haber salida. Devuelve { id, cleared, hits } o null.
 */
export function applyBoost(game, id, arg = {}) {
  const b = boosterById(id);
  if (!b || game.over || (b.level && !game.budget)) return null;
  const r = effect(game, b, arg);
  if (!r) return null;
  game.snap = null; // tras un potenciador ya no se puede deshacer la pieza anterior
  game.boosts = (game.boosts || 0) + 1;
  settleEnd(game);
  return { id, cleared: r.cleared || [], hits: r.hits || [] };
}
