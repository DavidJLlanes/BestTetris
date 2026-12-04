/**
 * Prueba de navegador (no entra en `npm test`): botones del paso entre rondas de Fortuna.
 * Volver atrás desde la sala no lleva a la tienda cerrada (antes «Siguiente ronda» saltaba una
 * ronda), la casa en la pausa pide un segundo toque («¿Rendirte?») y un desafío completado no
 * ofrece «Seguir sin fin». Sirve el repositorio él mismo. Uso: `node tests/e2e/fortuna-flow.e2e.cjs`.
 */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
(async () => {
  const b = await chromium.launch(); let fail = 0;
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.route('http://game.local/**', (r) => {
    const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
  });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => { fail++; console.log('FALLO (error)', e.message); });
  await p.goto('http://game.local/dev.html'); await p.waitForTimeout(1000);
  const st = () => p.evaluate(async () => {
    const { getRun } = await import('/src/fortuna/run/fortunaStore.js'); const run = getRun();
    const top = [...document.querySelectorAll('.overlay')].filter((o) => !o.hidden && !o.classList.contains('leave')).map((o) => o.id).pop();
    return { top, phase: run && run.phase, ronda: run && run.ronda };
  });
  const check = (ok, msg, s) => { if (!ok) { fail++; console.log('FALLO', msg, JSON.stringify(s)); } };
  const win = () => p.evaluate(async () => { const { app } = await import('/src/app/state.js'); const { finish } = await import('/src/core/game/finish.js'); app.game.score = 1e9; finish(app.game, true); });
  await p.evaluate(async () => (await import('/src/fortuna/flow/openFortuna.js')).openFortuna()); await p.waitForTimeout(500);
  await p.click('#f-start'); await p.waitForTimeout(500);
  await p.click('#fs-play'); await p.waitForTimeout(3300); await win(); await p.waitForTimeout(1800);
  let s = await st(); check(s.top === 'ov-fresult', 'tras ganar sale el resultado', s);
  await p.keyboard.press('Enter'); await p.waitForTimeout(700);
  s = await st(); check(s.top === 'ov-fshop', 'Enter en el resultado lleva a la tienda', s);
  await p.click('#fh-next'); await p.waitForTimeout(700);
  await p.keyboard.press('Escape'); await p.waitForTimeout(700);
  s = await st(); check(s.top === 'ov-fortuna' && s.ronda === 1, 'atrás desde la sala lleva al inicio de Fortuna sin saltar ronda', s);
  check(await p.isVisible('#f-resume'), 'el inicio ofrece Continuar', s);
  await p.click('#f-resume'); await p.waitForTimeout(500); await p.click('#fs-play'); await p.waitForTimeout(3300);
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  await p.click('#btn-home'); await p.waitForTimeout(300);
  s = await st(); check(s.top === 'ov-pause' && s.phase === 'play', 'un toque en casa durante la pausa no pierde la ronda', s);
  check((await p.textContent('#btn-home .home-ask')) === '¿Rendirte?', 'la casa avisa de que es rendirse', s);
  await p.click('#btn-home'); await p.waitForTimeout(700);
  s = await st(); check(s.phase === 'over', 'el segundo toque sí la da por perdida', s);
  await p.evaluate(async () => { const { beginRun } = await import('/src/fortuna/flow/beginRun.js'); const r = beginRun('clasica', 1); r.ronda = 2; (await import('/src/fortuna/run/fortunaStore.js')).saveFortuna(); (await import('/src/fortuna/flow/startRound.js')).startRound(); });
  await p.waitForTimeout(3300); await win(); await p.waitForTimeout(1800);
  await p.click('#fr-next'); await p.waitForTimeout(700);
  s = await st(); check(s.top === 'ov-fevent', 'tras el guardián sale la encrucijada', s);
  await p.click('#fe-skip'); await p.waitForTimeout(700); await p.click('#fh-next'); await p.waitForTimeout(700);
  for (const want of ['ov-fortuna', 'ov-menu']) { await p.keyboard.press('Escape'); await p.waitForTimeout(700); s = await st(); check(s.top === want, `atrás tras la encrucijada lleva a ${want} (nunca a la tienda cerrada)`, s); }
  await p.evaluate(async () => { const { beginRun } = await import('/src/fortuna/flow/beginRun.js'); const r = beginRun('clasica', 1, 'monje'); r.sala = 8; r.ronda = 2; (await import('/src/fortuna/run/fortunaStore.js')).saveFortuna(); (await import('/src/fortuna/flow/startRound.js')).startRound(); });
  await p.waitForTimeout(3300); await win(); await p.waitForTimeout(1800);
  check((await p.textContent('#fr-next')) === 'Volver a Fortuna', 'un desafío completado no ofrece seguir sin fin', await st());
  await b.close();
  console.log(fail ? `${fail} fallos` : 'Fortuna: resultado, tienda, sala y salida con su botón correcto');
  process.exit(fail ? 1 : 0);
})();
