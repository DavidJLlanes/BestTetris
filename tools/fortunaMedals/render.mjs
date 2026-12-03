/**
 * Dibuja los trofeos de Fortuna que tienen ilustración en art.mjs: SVG → PNG con Chromium →
 * WebP 128×128 en assets/achievements. Uso: node tools/fortunaMedals/render.mjs [id...]
 */
import { createRequire } from 'node:module';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ACHIEVEMENTS } from '../../src/achievements/registry.js';
import { medal } from './defs.mjs';
import { ART } from './art.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const OUT = new URL('../../assets/achievements/', import.meta.url).pathname;
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ART);
const dir = mkdtempSync(join(tmpdir(), 'fmed-'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 128, height: 128 }, deviceScaleFactor: 2 });
for (const id of ids) {
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  if (!a || !ART[id]) { console.log('sin ilustración:', id); continue; }
  await page.setContent(`<html><body style="margin:0;background:transparent">${medal(a.tier, ART[id]())}</body></html>`);
  const png = join(dir, `${id}.png`);
  await page.screenshot({ path: png, omitBackground: true, clip: { x: 0, y: 0, width: 128, height: 128 } });
  execFileSync('python3', ['-I', '-c', `from PIL import Image; Image.open(${JSON.stringify(png)}).resize((128,128), Image.LANCZOS).save(${JSON.stringify(join(OUT, id + '.webp'))}, 'WEBP', quality=82)`]);
  console.log('ok', id);
}
await browser.close();
