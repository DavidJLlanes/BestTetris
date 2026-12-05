/** Exporta los recortes de los atlas originales sin tocar los trofeos ilustrados aparte. */
import { readFileSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'assets/achievement-atlases');
const output = join(root, 'assets/achievements');
const { sheets } = JSON.parse(readFileSync(join(source, 'manifest.json'), 'utf8'));
const seen = new Set();
const temp = mkdtempSync(join(tmpdir(), 'besttris-trophies-'));
// Dos casillas del atlas cuarto conservan unas motas del vecino justo en el margen exterior.
const EDGE_CLEANUP = { 'time-1h': 'rectangle 241,0 255,255', 'all-modes': 'rectangle 0,0 14,255' };

try {
  for (const [sheetIndex, sheet] of sheets.entries()) {
    if (sheet.ids.length > sheet.columns * sheet.rows) throw Error(`Too many icons in ${sheet.file}`);
    const dir = join(temp, String(sheetIndex));
    execFileSync('mkdir', ['-p', dir]);
    execFileSync('convert', [join(source, sheet.file), '-crop', `${sheet.columns}x${sheet.rows}@`, '+repage', join(dir, 'cell-%02d.png')]);
    const cells = readdirSync(dir).filter((file) => file.endsWith('.png')).sort();
    if (cells.length !== sheet.columns * sheet.rows) throw Error(`Expected ${sheet.columns * sheet.rows} cells in ${sheet.file}, got ${cells.length}`);
    for (const [index, id] of sheet.ids.entries()) {
      if (!/^[a-z0-9-]+$/.test(id) || seen.has(id)) throw Error(`Duplicate or invalid achievement ID: ${id}`);
      seen.add(id);
      const args = [join(dir, cells[index]), '-resize', '240x240', '-background', 'none', '-gravity', 'center', '-extent', '256x256'];
      if (EDGE_CLEANUP[id]) args.push('-fill', 'none', '-draw', EDGE_CLEANUP[id]);
      execFileSync('convert', [...args, '-strip', '-quality', '90', '-define', 'webp:alpha-quality=100', join(output, `${id}.webp`)]);
    }
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
console.log(`Exported ${seen.size} unique transparent WebP trophies`);
