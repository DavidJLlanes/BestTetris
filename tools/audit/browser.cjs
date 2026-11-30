/**
 * Auditoría en navegador de todos los modos: en cada tamaño (iPhone, tablet vertical y horizontal,
 * PC) abre cada modo desde su tarjeta, juega con teclado, pausa, deshace, termina la partida y
 * comprueba la pantalla final, el récord guardado y que no haya errores en la consola.
 * Sirve el juego desde disco (sin servidor). Uso: node tools/audit/browser.cjs [carpeta]
 */
const path = require('path');
const fs = require('fs');
const { ENGINE, SIZES, newPage, state, key, botDrop, openMode, waitPlay, pw } = require('./kit.cjs');
const SHOTS = process.argv[2];
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;

/** Juega un modo completo y devuelve lo que ha fallado. */
async function auditMode(p, size, family, id, opts = {}) {
  const bad = [];
  p.errors.length = 0;
  await openMode(p, family, id);
  if (opts.afterOpen) await opts.afterOpen(p);
  let s = await waitPlay(p);
  if (s.screen !== 'play' || !s.g || !s.g.cur) { bad.push(`no arranca (pantalla ${s.screen})`); return bad; }
  // Controles: izquierda, derecha, giro, reserva
  const a = s.g.cur;
  await key(p, 'ArrowLeft'); let z = (await state(p)).g.cur;
  if (z && z.x !== a.x - 1 && z.t === a.t) bad.push('izquierda no mueve');
  await key(p, 'ArrowRight'); await key(p, 'ArrowUp');
  z = (await state(p)).g.cur;
  if (z && z.r === a.r && !['O', 'K', 'B', 'M'].includes(z.t) && !opts.noRotate && z.t === a.t) bad.push('girar no gira');
  if (!opts.noHold) { await key(p, 'KeyC'); const h = (await state(p)).g; if (h.hold === null && !h.over) bad.push('reservar no reserva'); }
  // Unas piezas bien puestas
  for (let i = 0; i < 6; i++) { await botDrop(p); await key(p, 'Space'); await p.waitForTimeout(120); }
  s = await state(p);
  if (s.g.pieces < 3 && !s.g.over) bad.push(`solo ${s.g.pieces} piezas tras soltar 6`);
  if (SHOTS) await p.screenshot({ path: `${SHOTS}/${size.name}-${id}.png` });
  // Pausa y vuelta
  await key(p, 'Escape'); await p.waitForTimeout(400);
  s = await state(p);
  if (s.screen !== 'pause' || !s.pause) bad.push(`pausa no abre (${s.screen})`);
  const t1 = s.g.time; await p.waitForTimeout(600);
  if ((await state(p)).g.time !== t1) bad.push('el tiempo corre en pausa');
  await key(p, 'Escape'); await waitPlay(p, 5000);
  s = await state(p);
  if (s.screen !== 'play') bad.push(`no vuelve de la pausa (${s.screen})`);
  // Deshacer
  if (s.g.undoRule) {
    const before = s.g.pieces; await key(p, 'Backspace'); await p.waitForTimeout(500);
    const u = await state(p);
    if (u.g.undos !== 1 || u.g.pieces >= before) bad.push(`deshacer no deshace (undos ${u.g.undos}, piezas ${before}→${u.g.pieces})`);
  }
  // Terminar: los modos con objetivo se acercan a él; el resto se llena soltando sin mirar
  if (opts.finish) await opts.finish(p);
  const t0 = Date.now();
  while (Date.now() - t0 < 40000) {
    s = await state(p);
    if (s.g.over) break;
    if (s.screen === 'play') { if (opts.win) await botDrop(p); await key(p, 'Space'); }
    await p.waitForTimeout(opts.win ? 90 : 60);
  }
  s = await state(p);
  if (!s.g.over && !opts.endless) bad.push('la partida no termina');
  if (s.g.over) {
    await p.waitForTimeout(2200); s = await state(p);
    if (!s.over && !s.jresult) bad.push('no sale la pantalla final');
    if (SHOTS) await p.screenshot({ path: `${SHOTS}/${size.name}-${id}-fin.png` });
    if (opts.record !== false && !s.g.undos) {
      const rec = await p.evaluate((k) => JSON.parse(localStorage.getItem('prisma.records') || '{}')[k], opts.recordKey || id);
      if ((s.g.won || !opts.needsWin) && !(rec && rec.length)) bad.push('no guarda el récord');
    }
  }
  if (p.errors.length) bad.push(...[...new Set(p.errors)].slice(0, 4));
  // Volver al menú
  await p.evaluate(async () => { const { goMenu } = await import('/src/app/goMenu.js'); goMenu(); });
  await p.waitForTimeout(700);
  return bad;
}

/** Zen y Deriva no acaban solos: se terminan desde la pausa con «Terminar y ver resultado». */
const endFromPause = async (p) => {
  await key(p, 'Escape'); await p.waitForTimeout(400);
  if (!(await p.isVisible('#btn-end'))) throw new Error('no hay botón Terminar en la pausa');
  await p.click('#btn-end');
};
const toGoal = (lines) => async (p) => p.evaluate(async (n) => { const { app } = await import('/src/app/state.js'); app.game.lines = Math.max(app.game.lines, n); }, lines);
const MODES = [
  ['clasicos', 'marathon', { undo: true }], ['clasicos', 'sprint', { win: true, needsWin: true, finish: toGoal(38) }], ['clasicos', 'ultra', { win: true, finish: async (p) => p.evaluate(async () => { const { app } = await import('/src/app/state.js'); app.game.time = 117; }) }],
  ['clasicos', 'master', { win: true, needsWin: true, finish: toGoal(98) }], ['clasicos', 'purist', { noHold: true, win: true, finish: toGoal(148) }], ['clasicos', 'zen', { undo: true, finish: endFromPause }],
  ['aventura', 'daily', { win: true, needsWin: true, finish: toGoal(38), recordKey: null }],
  ['raros', 'dig', { needsWin: true }], ['raros', 'tide', {}], ['raros', 'shadow', {}], ['raros', 'seasons', {}], ['raros', 'sway', {}], ['raros', 'chaos', {}], ['raros', 'powers', {}], ['raros', 'drift', { finish: endFromPause }],
  ['arcade', 'breaker', {}], ['arcade', 'invasion', {}], ['arcade', 'gems', {}], ['arcade', 'snake', {}], ['arcade', 'maze', {}], ['arcade', 'climb', {}], ['arcade', 'meteor', {}], ['arcade', 'pinball', {}], ['arcade', 'frog', {}],
];

(async () => {
  const browser = await pw[ENGINE].launch();
  const report = {};
  for (const size of SIZES) {
    const p = await newPage(browser, size);
    if (p.errors.length) report[`${size.name} carga`] = [...p.errors];
    if (SHOTS) await p.screenshot({ path: `${SHOTS}/${size.name}-menu.png` });
    for (const [fam, id, opts] of MODES) {
      if (ONLY && !ONLY.includes(id)) continue;
      if (id === 'daily') opts.recordKey = await p.evaluate(async () => { const { getMode } = await import('/src/modes/registry.js'); return getMode('daily').recordKey(); });
      let bad;
      try { bad = await auditMode(p, size, fam, id, opts); } catch (e) { bad = [`excepción: ${e.message.split('\n')[0]}`]; await p.evaluate(async () => { const { goMenu } = await import('/src/app/goMenu.js'); goMenu(); }).catch(() => {}); }
      report[`${size.name} ${id}`] = bad;
      console.log(size.name.padEnd(9), id.padEnd(9), bad.length ? 'FALLO ' + bad.join(' | ') : 'ok');
    }
    await p.context().close();
  }
  await browser.close();
  fs.writeFileSync(path.join(SHOTS || '.', `audit-${ENGINE}.json`), JSON.stringify(report, null, 1));
})();
