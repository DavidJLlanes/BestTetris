/** Una petición ligera para todas las miniaturas; el detalle conserva cada WebP original. */
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ACHIEVEMENTS } from '../src/achievements/registry.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = ACHIEVEMENTS.map(({ id }) => join(root, 'assets/achievements', `${id}.webp`));
const target = join(root, 'assets/achievements/trophy-atlas-v115.webp');
execFileSync('montage', [...files, '-thumbnail', '112x112', '-tile', '16x17', '-geometry', '112x112+0+0', '-background', 'none', '-quality', '50', '-define', 'webp:alpha-quality=80', target]);
console.log(`Built ${target} with ${files.length} trophy thumbnails`);
