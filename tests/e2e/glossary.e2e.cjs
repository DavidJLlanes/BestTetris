/**
 * Prueba de navegador (no entra en `npm test`): en un móvil, la ficha de Delfín sin combustible
 * explica sola el polvo cósmico la primera vez, cada etiqueta se explica al tocarla, el modo calma
 * se activa desde la ficha y el glosario se abre desde Controles y desde el mapa.
 * Uso: servir el juego en :8123 y `node tests/e2e/glossary.e2e.cjs [carpeta-capturas]`. Necesita Playwright.
 */
const { chromium, devices } = require('playwright');
const BEFORE = ['osa-menor', 'casiopea', 'cefeo', 'lince', 'osa-mayor', 'dragon', 'cancer', 'corona-boreal', 'boyero', 'virgo', 'leo', 'hidra', 'lira', 'flecha'];
const shots = process.argv[2];
(async () => {
  const b = await chromium.launch(); let fail = 0;
  const ok = (cond, msg) => { if (!cond) { fail++; console.log('FALLO:', msg); } };
  const p = await (await b.newContext({ ...devices['iPhone 13'] })).newPage();
  const levels = Object.fromEntries(BEFORE.map((id) => [id, { stars: 3, best: 5000, plays: 1, wins: 1, time: 60 }]));
  levels.delfin = { stars: 0, best: 16922, plays: 3, wins: 0, time: 0 };
  await p.addInitScript((j) => { if (!sessionStorage.seeded) { localStorage.setItem('prisma.journey', JSON.stringify(j)); sessionStorage.seeded = 1; } },
    { levels, earned: 200, spent: 140, bought: { freeze: 1 }, used: {}, fuel: { n: 0, at: Date.now() - 60000 }, calm: false });
  await p.goto('http://localhost:8123/dev.html');
  for (let i = 0; i < 40 && !(await p.evaluate(async () => !!(await import('/src/journey/map/mapState.js')).map.byId.delfin)); i++) await p.waitForTimeout(150);
  await p.evaluate(async () => {
    const { openJourney } = await import('/src/journey/ui/openJourney.js');
    const { openLevelCard } = await import('/src/journey/ui/levelCard.js');
    const { getLevel } = await import('/src/journey/catalog.js');
    openJourney(); setTimeout(() => openLevelCard(getLevel('delfin')), 300);
  });
  await p.waitForTimeout(1500);
  const text = (sel) => p.locator(sel).innerText();
  ok(await p.locator('#jc-explain').isVisible(), 'la ficha no explica sola lo nuevo');
  ok((await text('#jc-explain')).includes('Polvo cósmico'), 'lo primero que explica no es el polvo cósmico');
  if (shots) await p.screenshot({ path: `${shots}/1-ficha.png`, fullPage: false });
  await p.locator('#jc-tags [data-term=astro]').tap(); await p.waitForTimeout(400);
  ok((await text('#jc-explain')).includes('Astro'), 'tocar «2 astros» no lo explica');
  await p.locator('#jc-tags [data-term=garbage]').tap(); await p.waitForTimeout(400);
  ok((await text('#jc-explain')).includes('Roca'), 'tocar «filas de roca» no lo explica');
  await p.locator('#jc-lock [data-term=shop]').tap(); await p.waitForTimeout(400);
  ok((await text('#jc-explain')).includes('Planeta tienda'), 'tocar «planeta tienda» no lo explica');
  await p.locator('#jc-explain').scrollIntoViewIfNeeded();
  if (shots) await p.screenshot({ path: `${shots}/2-tienda.png` });
  ok(await p.locator('#jc-play').isDisabled(), 'sin combustible se puede despegar');
  await p.locator('#jc-calm').tap(); await p.waitForTimeout(400);
  ok(!(await p.locator('#jc-play').isDisabled()), 'el modo calma no deja despegar');
  ok(await p.locator('#jc-lock').isHidden(), 'el aviso de combustible sigue con el modo calma');
  await p.locator('#jc-bag .chip').tap(); await p.waitForTimeout(300);
  if (shots) await p.screenshot({ path: `${shots}/3-calma.png` });
  await p.locator('#jc-tags [data-term=dust]').tap(); await p.waitForTimeout(300);
  await p.locator('#jc-explain [data-glossary]').tap(); await p.waitForTimeout(900);
  ok(await p.locator('#ov-glossary').isVisible(), 'el glosario no se abre desde la ficha');
  ok(await p.locator('#gl-list canvas.gl-ico').count() >= 6, 'faltan los dibujos de las celdas');
  if (shots) await p.screenshot({ path: `${shots}/4-glosario.png` });
  await p.locator('#ov-glossary [data-back]').tap(); await p.waitForTimeout(700);
  ok(await p.locator('#ov-jlevel').isVisible(), 'volver del glosario no regresa a la ficha');
  await p.locator('#ov-jlevel [data-back]').tap(); await p.waitForTimeout(900);
  await p.locator('.jm-help').tap(); await p.waitForTimeout(900);
  ok(await p.locator('#ov-glossary').isVisible(), 'el botón ? del mapa no abre el glosario');
  await b.close();
  console.log(fail ? `${fail} fallos` : 'Ficha, etiquetas, modo calma y glosario explican cada término');
  process.exit(fail ? 1 : 0);
})();
