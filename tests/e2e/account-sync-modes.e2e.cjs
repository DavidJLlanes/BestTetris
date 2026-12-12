/**
 * Prueba de navegador (no entra en `npm test`): el progreso de TODOS los modos viaja con la cuenta.
 * Dos dispositivos con progreso distinto en Mosaico, Viaje, Fortuna, puzles y récords inician sesión
 * en la misma cuenta; después cada uno juega algo más (con la sesión abierta, sin recargar) y al
 * volver a abrir el otro lo tiene todo: estrellas, monedas, constelaciones, marcas sí/no y retos diarios.
 * Uso: como account-sync.e2e.cjs (juego servido CON PHP en :8123) con el usuario `modos` / `modos12345`.
 */
const { chromium } = require('playwright');
const URL = 'http://localhost:8123/';
const lvl = (stars, time) => ({ stars, best: stars * 1000, plays: 2, wins: 1, time });
const SEED_A = {
  mosaico: { levels: { 1: 3, 2: 3, 3: 2, 4: 3, 5: 1 }, levelBest: { 1: 900 }, earned: 120, spent: 40, tutorial: 1 },
  journey: { levels: { 'osa-menor': lvl(3, 90), lira: lvl(1, 150) }, earned: 300, spent: 100, bought: {}, used: {}, events: {}, seen: { 'osa-menor': 1 }, totals: {}, streak: 0, bestStreak: 2 },
  fortuna: { run: null, meta: { runs: 4, wins: 1, bestSala: 3, tutorialDone: false, dailyLast: '2026-12-01', dailyStreak: 5, used: ['a'], beaten: [], challenges: [] } },
  profile: { games: 9, puzzles: { p1: 40 } },
};
const SEED_B = {
  mosaico: { levels: { 1: 1, 2: 2, 6: 2 }, levelBest: { 6: 400 }, earned: 60, spent: 10, tutorial: 1 },
  journey: { levels: { lira: lvl(3, 110), flecha: lvl(2, 70) }, earned: 200, spent: 150, bought: {}, used: {}, events: {}, seen: {}, totals: {}, streak: 0, bestStreak: 1 },
  fortuna: { run: null, meta: { runs: 2, wins: 2, bestSala: 5, tutorialDone: true, dailyLast: '2026-12-11', dailyStreak: 1, used: ['b'], beaten: [], challenges: [] } },
  profile: { games: 3, puzzles: { p1: 25, p2: 60 } },
};

async function device(b, seed) {
  const ctx = await b.newContext({ viewport: { width: 440, height: 733 } });
  await ctx.addInitScript((s) => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    for (const [k, v] of Object.entries(s)) localStorage.setItem(`prisma.${k}`, JSON.stringify(v));
  }, seed);
  const p = await ctx.newPage();
  await p.goto(URL); await p.waitForTimeout(1200);
  return p;
}

async function login(p) {
  await p.evaluate(() => document.querySelector('[data-open="ov-profile"]').click());
  await p.waitForTimeout(500);
  await p.fill('#account-user', 'modos'); await p.fill('#account-pass', 'modos12345');
  await p.click('#account-login');
  await p.waitForTimeout(2500);
}

const read = (p) => p.evaluate(() => Object.fromEntries(['mosaico', 'journey', 'fortuna', 'profile'].map((k) => [k, JSON.parse(localStorage.getItem(`prisma.${k}`) || 'null')])));

function check(who, s, bad, extra) {
  const m = s.mosaico, j = s.journey, f = s.fortuna.meta;
  const want = { 1: 3, 2: 3, 3: 2, 4: 3, 5: 1, 6: 2, ...(extra ? { 7: 3 } : {}) };
  for (const [n, st] of Object.entries(want)) if ((m.levels || {})[n] !== st) bad.push(`${who}: Mosaico nivel ${n} tiene ${(m.levels || {})[n]} estrellas (esperaba ${st})`);
  if (m.earned !== 120 + (extra ? 30 : 0) || m.spent !== 40) bad.push(`${who}: monedas de Mosaico ${m.earned}/${m.spent}`);
  if (!j.levels['osa-menor'] || j.levels.lira.stars !== 3 || !j.levels.flecha) bad.push(`${who}: constelaciones ${JSON.stringify(j.levels)}`);
  if (j.levels.lira.time !== 110) bad.push(`${who}: mejor tiempo de Lira ${j.levels.lira.time} (esperaba 110)`);
  if (extra && (!j.levels.delfin || j.levels.delfin.stars !== 2)) bad.push(`${who}: no llegó la constelación jugada en el otro dispositivo`);
  if (j.earned !== 300 || j.spent !== 150) bad.push(`${who}: polvo estelar ${j.earned}/${j.spent}`);
  if (f.tutorialDone !== true) bad.push(`${who}: tutorial de Fortuna perdido`);
  if (f.dailyLast !== '2026-12-11' || f.dailyStreak !== 1) bad.push(`${who}: reto diario de Fortuna ${f.dailyLast} racha ${f.dailyStreak}`);
  if (f.bestSala !== 5 || f.runs !== 4 || !f.used.includes('a') || !f.used.includes('b')) bad.push(`${who}: marcas de Fortuna ${JSON.stringify(f)}`);
  if (s.profile.puzzles.p1 !== 25 || s.profile.puzzles.p2 !== 60) bad.push(`${who}: puzles ${JSON.stringify(s.profile.puzzles)}`);
}

(async () => {
  const b = await chromium.launch();
  const bad = [];
  const A = await device(b, SEED_A);
  await login(A);
  const B = await device(b, SEED_B);
  await login(B);
  await A.reload(); await A.waitForTimeout(2000);
  check('A', await read(A), bad, false);
  check('B', await read(B), bad, false);
  // B sigue jugando con la sesión abierta: un nivel de Mosaico y una constelación
  await B.evaluate(async () => {
    const { saveLevel } = await import('/src/mosaico/progress/saveLevel.js');
    const { earnCoins } = await import('/src/mosaico/store/earnCoins.js');
    saveLevel(7, 3, 800); earnCoins(30);
    const { getJourney, saveJourney, levelEntry } = await import('/src/journey/progress/journeyStore.js');
    const e = levelEntry(getJourney(), 'delfin'); e.stars = 2; e.wins = 1; e.plays = 1; saveJourney();
  });
  await B.waitForTimeout(6500); // se sube sola unos segundos después
  await A.reload(); await A.waitForTimeout(2000); // A vuelve a abrir el juego
  check('A tras jugar en B', await read(A), bad, true);
  await b.close();
  if (bad.length) { console.error('FALLOS:\n' + bad.join('\n')); process.exit(1); }
  console.log('El progreso de todos los modos se sincroniza entre dispositivos');
})();
