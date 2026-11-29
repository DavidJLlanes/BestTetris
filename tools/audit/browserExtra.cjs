/**
 * Auditoría en navegador de lo que no es una tarjeta de modo normal: tutorial, Viaje (mapa →
 * ficha → partida → resultado), puzles, 2 jugadores y mando. Uso igual que browser.cjs.
 */
const fs = require('fs');
const path = require('path');
const { ENGINE, SIZES, newPage, state, key, botDrop, openMode, waitPlay, pw } = require('./kit.cjs');
const SHOTS = process.argv[2];
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const shot = (p, size, name) => SHOTS && p.screenshot({ path: `${SHOTS}/${size.name}-${name}.png` });
const home = (p) => p.evaluate(async () => { const { goMenu } = await import('/src/app/goMenu.js'); goMenu(); });

async function waitFor(p, fn, ms = 8000, arg) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { if (await p.evaluate(fn, arg)) return true; await p.waitForTimeout(150); }
  return false;
}
const visible = (id) => { const e = document.getElementById(id); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; };

const CHECKS = {
  async touch(p, size) {
    if (!size.touch) return [];
    const bad = [];
    for (const [fam, id] of [['clasicos', 'marathon'], ['raros', 'chaos'], ['arcade', 'breaker'], ['arcade', 'invasion'], ['arcade', 'gems'], ['raros', 'powers']]) {
      await openMode(p, fam, id);
      if (!(await waitPlay(p)).g) { bad.push(`${id}: no arranca`); continue; }
      const tapAct = async (act) => { const b = await p.locator(`#touch [data-act=${act}]`).boundingBox(); if (!b) return false; await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(80); return true; };
      let a = (await state(p)).g.cur;
      if (!(await tapAct('left'))) { bad.push(`${id}: sin botones táctiles`); await home(p); continue; }
      let z = (await state(p)).g.cur; if (z.x !== a.x - 1 && z.t === a.t) bad.push(`${id}: ◀ no mueve`);
      a = z; await tapAct('cw'); z = (await state(p)).g.cur; if (z.r === a.r && z.t === a.t && !['O', 'B', 'M', 'K'].includes(z.t)) bad.push(`${id}: girar no gira`);
      // Toque en el tablero = girar; deslizar rápido hacia abajo = soltar
      const board = await p.locator('#board').boundingBox();
      const n = (await state(p)).g.pieces;
      // Los eventos se lanzan seguidos dentro de la página: por CDP llegan a 100 ms y ningún golpe parece rápido
      await p.evaluate(({ x, y }) => {
        const el = document.getElementById('board');
        const ev = (type, yy) => el.dispatchEvent(new PointerEvent(type, { pointerId: 7, pointerType: 'touch', clientX: x, clientY: yy, bubbles: true, isPrimary: true }));
        ev('pointerdown', y); ev('pointermove', y + 90); ev('pointermove', y + 180); ev('pointerup', y + 180);
      }, { x: board.x + board.width / 2, y: board.y + board.height * 0.3 });
      await p.waitForTimeout(150);
      if ((await state(p)).g.pieces <= n) bad.push(`${id}: deslizar rápido abajo no suelta`);
      if (id === 'invasion') {
        const shots = await p.evaluate(async () => { const { app } = await import('/src/app/state.js'); const c = app.game.custom; return (c.shots || []).length + (app.game.stats.shots || 0); });
        const b2 = await p.locator('#touch [data-act=cw]').boundingBox();
        await p.touchscreen.tap(b2.x + b2.width / 2, b2.y + b2.height / 2); await p.waitForTimeout(30);
        const after = await p.evaluate(async () => { const { app } = await import('/src/app/state.js'); const c = app.game.custom; return (c.shots || []).length + (app.game.stats.shots || 0); });
        if (after <= shots) bad.push('invasion: girar no dispara');
      }
      await shot(p, size, `tactil-${id}`);
      await home(p); await p.waitForTimeout(500);
    }
    return bad;
  },
  async tutorial(p, size) {
    const bad = [];
    await openMode(p, 'aventura', 'tutorial');
    if (!(await waitPlay(p)).g) return ['no arranca'];
    const step = () => p.evaluate(async () => (await import('/src/app/state.js')).app.game.custom.step);
    const tries = { 0: ['ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'], 1: ['ArrowUp', 'KeyZ', 'ArrowUp'], 3: ['Space'], 4: ['KeyC'] };
    for (let i = 0; i < 60; i++) {
      const s = await state(p); if (s.g.over) break;
      const st = await step();
      if (st === 2) { await p.keyboard.down('ArrowDown'); await p.waitForTimeout(500); await p.keyboard.up('ArrowDown'); }
      else if (st === 5) { await botDrop(p); await key(p, 'Space'); }
      else for (const k of tries[st] || []) await key(p, k);
      await p.waitForTimeout(600);
      if (i === 3) await shot(p, size, 'tutorial');
    }
    const s = await state(p);
    if (!s.g.over || !s.g.won) bad.push(`no se completa (paso ${await step()})`);
    if (!(await p.evaluate(() => localStorage.getItem('prisma.tutorialDone') === 'true'))) bad.push('no guarda tutorial hecho');
    await home(p); return bad;
  },
  async journey(p, size) {
    const bad = [];
    await openMode(p, 'aventura', 'journey');
    if (!(await waitFor(p, visible, 8000, 'ov-journey'))) return ['no abre el mapa'];
    await p.waitForTimeout(1500);
    await shot(p, size, 'viaje-mapa');
    await p.evaluate(() => document.querySelector('#jm-nodes [data-node="osa-menor"]').click());
    if (!(await waitFor(p, visible, 5000, 'ov-jlevel'))) return ['no abre la ficha de la constelación'];
    await p.waitForTimeout(500); await shot(p, size, 'viaje-ficha');
    await p.click('#jc-play');
    const s = await waitPlay(p, 8000);
    if (!s.g) return ['no despega'];
    await key(p, 'Escape'); await p.waitForTimeout(300);
    if ((await state(p)).screen !== 'pause') bad.push('pausa no abre');
    await key(p, 'Escape'); await waitPlay(p);
    for (let i = 0; i < 200; i++) { const z = await state(p); if (z.g.over) break; if (z.screen === 'play') { await botDrop(p); await key(p, 'Space'); } await p.waitForTimeout(90); }
    const z = await state(p);
    if (!z.g.won) bad.push(`no gana la primera constelación (líneas ${z.g.lines})`);
    if (!(await waitFor(p, visible, 6000, 'ov-jresult'))) bad.push('no sale el resultado');
    await p.waitForTimeout(1200); await shot(p, size, 'viaje-resultado');
    const stars = await p.evaluate(() => (JSON.parse(localStorage.getItem('prisma.journey') || '{}').levels || {})['osa-menor']);
    if (!stars || !stars.stars) bad.push('no guarda las estrellas');
    await p.click('#jr-continue');
    if (!(await waitFor(p, visible, 6000, 'ov-journey'))) bad.push('«Continuar el viaje» no vuelve al mapa');
    await p.waitForTimeout(2500);
    await home(p); return bad;
  },
  async puzzles(p, size) {
    const bad = [];
    await p.click('[data-family=aventura]'); await p.waitForTimeout(400);
    await p.click('#mode-list [data-open-puzzles]');
    if (!(await waitFor(p, visible, 5000, 'ov-puzzles'))) return ['no abre los puzles'];
    await p.waitForTimeout(600); await shot(p, size, 'puzles');
    const id = await p.evaluate(() => document.querySelector('[data-puzzle]').dataset.puzzle);
    await p.click(`[data-puzzle="${id}"]`);
    if (!(await waitPlay(p)).g) return ['el puzle no arranca'];
    await p.evaluate(async () => { const { app } = await import('/src/app/state.js'); const { solvable } = await import('/src/puzzles/solver/solvable.js'); window.__solvable = solvable(app.game); });
    for (let i = 0; i < 40; i++) { const z = await state(p); if (z.g.over) break; await botDrop(p); await key(p, 'Space'); await p.waitForTimeout(150); }
    const z = await state(p);
    if (!z.g.over) bad.push('el puzle no termina');
    if (z.g.over && !z.g.won && (await p.evaluate(() => window.__solvable))) bad.push('puzle con solución no se gana con el jugador automático (revisar)');
    await p.waitForTimeout(1800); await shot(p, size, 'puzle-fin');
    if (z.g.won && !(await p.evaluate((k) => JSON.stringify(JSON.parse(localStorage.getItem('prisma.profile') || '{}').puzzles || {}).includes(k), id))) bad.push('no guarda el puzle resuelto');
    await home(p); return bad;
  },
  async versus(p, size) {
    if (size.name === 'iphone') return []; // en móvil no hay modo a dos
    const bad = [];
    const btn = await p.$('[data-open="ov-versus"]');
    if (!btn || !(await btn.isVisible())) return size.touch ? [] : ['no hay botón 2 jugadores'];
    await btn.click();
    if (!(await waitFor(p, visible, 4000, 'ov-versus'))) return ['no abre'];
    await p.click('#vs-start');
    if (!(await waitFor(p, async () => (await import('/src/app/state.js')).app.screen === 'versus', 6000))) return ['no empieza'];
    const vs = () => p.evaluate(async () => { const { vs } = await import('/src/versus/state.js'); return vs.players.map((q) => ({ x: q.game.cur && q.game.cur.x, over: q.game.over, pieces: q.game.stats.pieces })); });
    const a = await vs();
    await key(p, 'KeyA'); await key(p, 'ArrowRight');
    const b = await vs();
    if (b[0].x !== a[0].x - 1) bad.push('jugador 1 no se mueve con A');
    if (b[1].x !== a[1].x + 1) bad.push('jugador 2 no se mueve con →');
    await shot(p, size, 'versus');
    for (let i = 0; i < 80; i++) { await key(p, 'Space'); if ((await p.evaluate(async () => (await import('/src/app/state.js')).app.screen)) !== 'versus') break; }
    if (!(await waitFor(p, visible, 5000, 'ov-vover'))) bad.push('no sale el final de ronda');
    await shot(p, size, 'versus-fin');
    await p.click('#vover-menu');
    await p.waitForTimeout(800); return bad;
  },
  async pad(p, size) {
    if (size.touch) return [];
    const bad = [];
    await p.evaluate(() => {
      const pad = { id: 'Xbox audit', index: 0, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) };
      window.__pad = pad; navigator.getGamepads = () => [pad, null, null, null];
      window.__press = (i, on) => { pad.buttons[i] = { pressed: on, value: on ? 1 : 0 }; pad.timestamp++; };
      const ev = new Event('gamepadconnected'); ev.gamepad = pad; dispatchEvent(ev);
    });
    const tap = async (i) => { await p.evaluate((i) => __press(i, true), i); await p.waitForTimeout(220); await p.evaluate((i) => __press(i, false), i); await p.waitForTimeout(260); };
    await openMode(p, 'clasicos', 'marathon');
    const s = await waitPlay(p);
    if (!s.g) return ['no arranca'];
    const a = (await state(p)).g.cur;
    await tap(14); let z = (await state(p)).g.cur; if (!(z.x < a.x)) bad.push('cruceta izquierda no mueve');
    await tap(0); z = (await state(p)).g.cur; if (z.r === a.r && z.t !== 'O') bad.push('A no gira');
    await tap(4); if ((await state(p)).g.hold === null) bad.push('LB no reserva');
    const n = (await state(p)).g.pieces; await tap(12); if ((await state(p)).g.pieces !== n + 1) bad.push('arriba no suelta');
    await tap(9); await p.waitForTimeout(300); if ((await state(p)).screen !== 'pause') bad.push('Start no pausa');
    await tap(9); await waitPlay(p);
    if ((await state(p)).screen !== 'play') bad.push('Start no reanuda');
    await home(p); await p.waitForTimeout(600);
    // En el menú: la cruceta mueve el foco y A abre lo enfocado
    const focus = () => p.evaluate(() => { const e = document.activeElement; return e ? (e.dataset.mode || e.dataset.family || e.id || e.className || e.tagName) : ''; });
    const f0 = await focus(); await tap(13); await tap(13); const f1 = await focus();
    if (f0 === f1) bad.push(`la cruceta no mueve el foco del menú (${f0})`);
    await tap(0); await p.waitForTimeout(1500);
    const moved = await p.evaluate(async () => (await import('/src/app/state.js')).app.screen !== 'menu' || !!document.querySelector('.overlay:not([hidden]):not(#ov-menu)'));
    if (!moved) bad.push(`A no abre lo enfocado (${f1})`);
    await home(p); return bad;
  },
};

(async () => {
  const browser = await pw[ENGINE].launch();
  const report = {};
  for (const size of SIZES) {
    for (const [name, fn] of Object.entries(CHECKS)) {
      if (ONLY && !ONLY.includes(name)) continue;
      const p = await newPage(browser, size); p.errors.length = 0;
      let bad;
      try { bad = await fn(p, size); } catch (e) { bad = [`excepción: ${e.message.split('\n')[0]}`]; }
      if (p.errors.length) bad.push(...[...new Set(p.errors)].slice(0, 4));
      report[`${size.name} ${name}`] = bad;
      console.log(size.name.padEnd(9), name.padEnd(9), bad.length ? 'FALLO ' + bad.join(' | ') : 'ok');
      await p.context().close();
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(SHOTS || '.', `audit-extra-${ENGINE}.json`), JSON.stringify(report, null, 1));
})();
