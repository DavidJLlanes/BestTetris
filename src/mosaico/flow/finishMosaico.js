import { app } from '../../app/state.js';
import { showOverlay } from '../../ui/overlays.js';
import { emit } from '../../app/bus.js';
import { playSfx } from '../../audio/index.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { starsFor } from '../core/level/starsFor.js';
import { saveLevel } from '../progress/saveLevel.js';
import { renderOver } from '../ui/renderOver.js';
import { playStars } from '../ui/over/playStars.js';
import { coinMult } from '../progress/coinMult.js';
import { SHAPES_BY_BARRIO } from '../config/shapes.js';
import { FREE_BASE } from '../progress/freeSet.js';
import { levelCoins } from '../progress/levelCoins.js';
import { freeCoins } from '../progress/freeCoins.js';
import { grantBoosts } from '../progress/grantBoosts.js';
import { earnCoins } from '../store/earnCoins.js';
import { totalStars } from '../progress/totalStars.js';
import { progressCards } from '../album/progressCards.js';
import { giveCards } from '../album/giveCards.js';
import { winDaily } from '../daily/winDaily.js';
import { mz } from './state.js';
import { tut } from '../tutorial/tutorialState.js';
import { endTutorial } from '../tutorial/endTutorial.js';

/** Fin de la partida: guarda récord, estrellas, monedas y contadores, abre potenciadores y enseña el resultado. */
export function finishMosaico() {
  const g = mz.game, data = getMosaico();
  const s = data.stats;
  s.games = (s.games || 0) + 1; s.lines = (s.lines || 0) + g.lines; s.pieces = (s.pieces || 0) + g.placed;
  s.perfects = (s.perfects || 0) + g.perfects; s.bestCombo = Math.max(s.bestCombo || 0, g.bestCombo);
  if (tut.on) endTutorial(); // la partida del tutorial terminó (también si se rindió o usó un potenciador)
  let info, cards = 0;
  if (mz.kind === 'level') {
    const stars = starsFor(g), prevBest = (data.levelBest || {})[mz.levelN] || 0, total = totalStars();
    const before = saveLevel(mz.levelN, stars, g.score);
    cards = progressCards(total, totalStars(), mz.level.boss && stars > 0 && !before);
    const shapes = mz.level.boss && stars && !before && mz.level.barrio + 1 >= FREE_BASE ? SHAPES_BY_BARRIO[mz.level.barrio + 1] || [] : [];
    info = { level: mz.level, stars, before, prevBest, shapes, coins: levelCoins(mz.level, stars, before) };
  } else if (mz.kind === 'daily') {
    const day = g.won ? winDaily(mz.level.daily) : { first: false, coins: 0, cards: 0 };
    cards = day.cards;
    info = { level: mz.level, stars: starsFor(g), before: 0, prevBest: 0, day, coins: day.coins };
  } else {
    const prev = data.best.free || 0;
    data.best.free = Math.max(prev, g.score);
    saveMosaico();
    info = { prevBest: prev, coins: freeCoins(g.score) };
  }
  info.coins = Math.round(info.coins * coinMult()); // los barrios que brillan enteros dan más
  earnCoins(info.coins);
  info.fresh = grantBoosts();
  info.album = cards > 0 ? giveCards(cards) : null;
  saveMosaico(); // los contadores de partidas, aunque no haya premio
  app.screen = 'mover';
  mz.endAt = Date.now();
  renderOver(g, info);
  showOverlay('ov-mover');
  if (info.level && info.stars && !info.day) playStars(info.stars);
  if (info.coins) playSfx('mCoin');
  if (info.album) setTimeout(() => playSfx('mCard'), 700 + (info.stars || 0) * 330);
  emit('mosaico', { kind: mz.kind, mz: g, won: g.won, boss: !!(mz.level && mz.level.boss), barrio: mz.level ? mz.level.barrio : -1, boosts: g.boosts || 0, save: getMosaico() }); // logros
}
