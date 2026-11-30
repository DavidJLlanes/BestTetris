/** Piezas comunes de las auditorías en navegador: servir desde disco, abrir página, leer estado, teclas y jugador automático. */
const path = require('path');
const fs = require('fs');
const pw = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const ENGINE = process.argv[3] || 'chromium';
const SIZES = [
  { name: 'iphone', w: 440, h: 733, touch: true, ua: pw.devices['iPhone 13'].userAgent, screen: { width: 440, height: 956 } },
  { name: 'tablet-v', w: 800, h: 1150, touch: true, ua: pw.devices['Galaxy Tab S4'].userAgent },
  { name: 'tablet-h', w: 1280, h: 758, touch: true, ua: pw.devices['Galaxy Tab S4'].userAgent },
  { name: 'pc', w: 1920, h: 1000, touch: false },
].filter((s) => !process.env.SIZES || process.env.SIZES.split(',').includes(s.name));
const TYPES = { js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', webmanifest: 'application/manifest+json', woff2: 'font/woff2', mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav' };
const HOST = 'http://besttris.test';

async function serve(ctx) {
  await ctx.route(`${HOST}/**`, (r) => {
    let p = decodeURIComponent(new URL(r.request().url()).pathname);
    if (p === '/') p = process.env.BUILT ? '/index.html' : '/dev.html'; // dev.html: módulos sueltos, para leer el estado
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { console.log('   404', p); return r.fulfill({ status: 404, body: '' }); }
    r.fulfill({ status: 200, contentType: TYPES[path.extname(f).slice(1)] || 'application/octet-stream', body: fs.readFileSync(f) });
  });
  await ctx.route(/^(?!http:\/\/besttris\.test)/, (r) => r.abort());
}

/** Progreso de partida: tutorial hecho y Arcade abierto, para poder entrar en todos los modos. */
const SEED_STORAGE = () => {
  if (localStorage.getItem('audit.seeded')) return;
  localStorage.setItem('audit.seeded', '1');
  localStorage.setItem('prisma.tutorialDone', 'true');
  const d = new Date().toLocaleDateString('es-ES');
  const rec = { value: 5000, score: 5000, lines: 10, level: 1, time: 60, date: d };
  localStorage.setItem('prisma.records', JSON.stringify(Object.fromEntries(['breaker', 'invasion', 'gems', 'snake', 'maze', 'climb', 'meteor', 'pinball'].map((id) => [id, [rec]]))));
};

async function newPage(browser, size) {
  const ctx = await browser.newContext({ viewport: { width: size.w, height: size.h }, screen: size.screen, hasTouch: size.touch, isMobile: ENGINE === 'chromium' && size.name === 'iphone', userAgent: size.ua, deviceScaleFactor: size.dsf || 1 });
  await serve(ctx);
  await ctx.addInitScript(SEED_STORAGE);
  const p = await ctx.newPage();
  p.errors = [];
  p.on('pageerror', (e) => p.errors.push(`pageerror: ${e.message} @ ${(e.stack || '').split('\n').slice(1, 3).join(' ').trim()}`));
  p.on('console', (m) => { if (m.type() === 'error') p.errors.push(`console: ${m.text()}`); });
  await p.goto(`${HOST}/`); await p.waitForTimeout(1800);
  return p;
}

const state = (p) => p.evaluate(async () => {
  const { app } = await import('/src/app/state.js');
  const g = app.game;
  const vis = (id) => { const e = document.getElementById(id); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; };
  return {
    screen: app.screen, mode: app.modeId,
    g: g && { over: g.over, won: g.won, score: g.score, lines: g.lines, time: g.time, pieces: g.stats.pieces, undos: g.stats.undos, cur: g.cur && { t: g.cur.type, x: g.cur.x, y: g.cur.y, r: g.cur.rot }, hold: g.hold, histLen: g.history.length, undoRule: g.rules.undo },
    over: vis('ov-over'), jresult: vis('ov-jresult'), pause: vis('ov-pause'), menu: vis('ov-menu'),
  };
});

const key = async (p, code, n = 1) => { for (let i = 0; i < n; i++) { await p.keyboard.press(code); await p.waitForTimeout(40); } };

/** El jugador automático coloca la pieza actual en la mejor posición y la suelta con Espacio. */
const botDrop = (p) => p.evaluate(async () => {
  const { app } = await import('/src/app/state.js');
  const { aim } = await import('/tools/audit/bot.js');
  if (app.game && app.game.cur && !app.game.clearing) aim(app.game);
});

async function openMode(p, family, id) {
  await p.evaluate(() => { const b = document.querySelector('#ov-menu:not([hidden])'); if (!b) document.querySelector('[data-act=home], #home-btn')?.click(); });
  await p.click(`[data-family=${family}]`); await p.waitForTimeout(450);
  await p.click(`#mode-list button[data-mode=${id}]`);
}

async function waitPlay(p, ms = 6000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { const s = await state(p); if (s.screen === 'play' && s.g && s.g.cur) return s; await p.waitForTimeout(150); }
  return state(p);
}


module.exports = { ROOT, ENGINE, SIZES, HOST, newPage, state, key, botDrop, openMode, waitPlay, pw };
