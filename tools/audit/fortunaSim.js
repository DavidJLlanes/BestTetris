/**
 * Partidas automáticas de Fortuna sin navegador: el jugador automático juega cada ronda y una
 * tienda sencilla compra talismanes, reliquias y prismas. Sirve para ajustar objetivos y precios.
 * Uso: node tools/audit/fortunaSim.js [partidas] [riesgo] [bolsa]
 */
import { createGame, spawn, tick, hardDrop } from '../../src/core/game/index.js';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { makeRoundMode } from '../../src/fortuna/round/makeRoundMode.js';
import { finishRound } from '../../src/fortuna/run/finishRound.js';
import { fusionsReady } from '../../src/fortuna/shop/fusionsReady.js';
import { fuseTalismans } from '../../src/fortuna/shop/fuseTalismans.js';
import { chooseEvent } from '../../src/fortuna/encrucijadas/chooseEvent.js';
import { encrucijadaById } from '../../src/fortuna/config/encrucijadas.js';
import { nextRound } from '../../src/fortuna/run/nextRound.js';
import { openStock, reroll } from '../../src/fortuna/shop/rollShop.js';
import { buyItem } from '../../src/fortuna/shop/buyItem.js';
import { TALISMANS } from '../../src/fortuna/talismans/index.js';
import { roundTarget } from '../../src/fortuna/run/roundTarget.js';
import { aim } from './bot.js';
import { contratoById } from '../../src/fortuna/config/contratos.js';
import { roundSummary } from '../../src/fortuna/contratos/roundSummary.js';

const DT = 1 / 60;
const ALL = new Set(TALISMANS.map((t) => t.id));

function seeded(seed) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

export function playRound(run, seed) {
  const mode = makeRoundMode(run);
  const g = createGame(mode, { rng: seeded(seed) });
  spawn(g);
  let frames = 0;
  while (!g.over && frames < 60 * 60 * 20) {
    if (g.cur && !g.clearing) { const id = g.cur; if (aim(g)) hardDrop(g); if (g.cur === id) tick(g, DT); }
    tick(g, DT); frames++;
  }
  const c = g.custom;
  const left = Math.max(0, c.limit - g.stats.pieces), k = c.contract && contratoById(c.contract);
  return {
    g, result: { contract: k && g.won && k.met(roundSummary(c, left)) ? k.id : null, won: g.won, left: Math.max(0, c.limit - g.stats.pieces), coins: c.coins, breaks: c.breaks, plays: c.plays, lines: c.lines, bestPlay: c.bestPlay, bestName: c.bestName, talismans: c.run.talismans, levels: c.run.levels },
  };
}

function shop(run, unlocked) {
  openStock(run, unlocked);
  for (let pass = 0; pass < 3; pass++) {
    run.shop.items.forEach((it, i) => {
      if (it.sold || it.k === 'service') return;
      if (it.k === 'talisman' && run.talismans.length < run.slots && run.coins >= it.price) buyItem(run, i);
      if (it.k === 'reliquia' && run.coins - it.price >= 2) buyItem(run, i);
      if (it.k === 'prisma' && run.coins - it.price >= 5 && ['simple', 'doble'].includes(it.play)) buyItem(run, i);
    });
    if (run.talismans.length < run.slots && run.coins >= 8) reroll(run, unlocked); else break;
  }
}

/** El bot toma en cada encrucijada el primer camino que pueda (o el segundo, o ninguno). */
function pickEvent(run) {
  const e = encrucijadaById(run.event.id), i = e.opts.findIndex((o) => !o.can || o.can(run));
  chooseEvent(run, i);
}

export function playRun(seed, risk = 1, bolsaId = 'clasica', challenge = null) {
  const run = newRun({ seed, risk, bolsaId, challenge, unlocked: ALL });
  const log = [];
  for (let i = 0; i < 40; i++) {
    const { g, result } = playRound(run, seed * 31 + i);
    run.talismans = result.talismans;
    run.levels = result.levels;
    log.push(`${run.sala}.${run.ronda + 1} ${g.score}/${roundTarget(run)}${g.won ? '' : ' X'}`);
    const r = finishRound(run, result);
    if (!r.won || r.final) return { sala: run.sala, ronda: run.ronda, won: r.final, log, run };
    if (run.event) pickEvent(run);
    shop(run, ALL);
    for (const f of fusionsReady(run)) fuseTalismans(run, f.id);
    nextRound(run);
  }
  return { sala: run.sala, log, run };
}

if ((process.argv[1] || '').endsWith('fortunaSim.js')) {
  const n = +process.argv[2] || 6, risk = +process.argv[3] || 1;
  const res = [];
  for (let s = 1; s <= n; s++) {
    const r = playRun(s * 101, risk, process.argv[4]);
    res.push(r.sala);
    console.log(`partida ${s}: sala ${r.sala}${r.won ? ' GANADA' : ''} · ${r.run.talismans.map((t) => t.id).join(',')} · mejor ${r.run.stats.bestPlay}\n   ${r.log.join(' | ')}`);
  }
  console.log('salas:', res.join(' '));
}
