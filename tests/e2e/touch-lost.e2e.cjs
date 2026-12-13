/**
 * Prueba de navegador (no entra en `npm test`): el táctil nunca se queda muerto. En una partida del
 * Viaje (Flecha, el nivel 14, donde las piezas no giran) se pierde a propósito el final de un toque
 * (llega pointerdown pero nunca pointerup ni pointercancel, como en iOS al ir a segundo plano o con
 * un aviso del sistema) y se comprueba que el siguiente deslizamiento sigue moviendo la pieza. Además
 * comprueba que tocar para girar gira la pieza en Flecha (nivel 14). Lo mismo en Mosaico (coger pieza).
 * Uso: servir el juego en :8123 y `node tests/e2e/touch-lost.e2e.cjs`. Necesita Playwright.
 */
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); const bad = [];
  const ctx = await b.newContext({ viewport: { width: 440, height: 733 }, screen: { width: 440, height: 956 }, isMobile: true, hasTouch: true, userAgent: devices['iPhone 13'].userAgent });
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await p.goto('http://localhost:8123/dev.html'); await p.waitForTimeout(1000);
  await p.evaluate(async () => {
    const { getLevel } = await import('/src/journey/catalog.js');
    const { makeLevelMode } = await import('/src/journey/mode/makeLevelMode.js');
    const { startGame } = await import('/src/app/startGame.js');
    startGame(makeLevelMode(getLevel('flecha'), []));
  });
  await p.waitForTimeout(3500);
  const x = () => p.evaluate(async () => (await import('/src/app/state.js')).app.game.cur.x);
  const tp = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
  const swipe = async (dx) => { await tp('touchStart', [{ x: 220, y: 250 }]); for (let k = 1; k <= 6; k++) { await tp('touchMove', [{ x: 220 + dx * k / 6, y: 250 }]); await p.waitForTimeout(16); } await tp('touchEnd', []); await p.waitForTimeout(80); };
  const lose = (sel) => p.evaluate((s) => document.querySelector(s).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 77, pointerType: 'touch', isPrimary: true, clientX: 220, clientY: 250 })), sel);
  let a = await x(); await swipe(-90); if (await x() >= a) bad.push('el deslizamiento no mueve la pieza');
  await lose('#board');
  a = await x(); await swipe(90); if (await x() <= a) bad.push('tras perder el final de un toque, el tablero ya no responde');
  const rot = () => p.evaluate(async () => (await import('/src/app/state.js')).app.game.cur.rot);
  for (let k = 0; k < 6 && (await p.evaluate(async () => (await import('/src/app/state.js')).app.game.cur.type)) === 'O'; k++) { await p.keyboard.press('Space'); await p.waitForTimeout(500); }
  const r0 = await rot(); await p.touchscreen.tap(300, 300); await p.waitForTimeout(300);
  if ((await rot()) === r0 && (await p.evaluate(async () => (await import('/src/app/state.js')).app.game.cur.type)) !== 'O') bad.push('tocar para girar no gira la pieza en Flecha');
  // Mosaico: un toque perdido en la bandeja no impide arrastrar después
  await p.evaluate(async () => { (await import('/src/mosaico/flow/startMosaico.js')).startMosaico('level', 2); });
  await p.waitForTimeout(800);
  await lose('#mz-stage');
  const pick = await p.evaluate(async () => { const { mz } = await import('/src/mosaico/flow/state.js'); const r = mz.layout.slots[0], c = document.getElementById('mz-stage').getBoundingClientRect(); return [c.left + r.x + r.w / 2, c.top + r.y + r.h / 2]; });
  await tp('touchStart', [{ x: pick[0], y: pick[1] }]); await tp('touchMove', [{ x: pick[0], y: pick[1] - 60 }]); await p.waitForTimeout(50);
  if (!(await p.evaluate(async () => !!(await import('/src/mosaico/flow/state.js')).mz.drag))) bad.push('Mosaico: tras perder un toque no se puede coger una pieza');
  await tp('touchEnd', []);
  await b.close();
  if (bad.length) { console.error('FALLOS:\n' + bad.join('\n')); process.exit(1); }
  console.log('El táctil sigue respondiendo aunque se pierda el final de un toque');
})();
