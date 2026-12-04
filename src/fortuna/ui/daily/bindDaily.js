import { $ } from '../../../util/dom.js';
import { playSfx } from '../../../audio/index.js';
import { getRun, getMeta } from '../../run/fortunaStore.js';
import { codeLocked } from '../../daily/codeLocked.js';
import { beginRun } from '../../flow/beginRun.js';
import { openSala } from '../../flow/openSala.js';
import { confirmTap } from '../confirmTap.js';
import { dailyKey } from '../../daily/dailyKey.js';
import { dailySetup } from '../../daily/dailySetup.js';
import { parseRunCode } from '../../daily/seedCode.js';
import { BOLSAS } from '../../config/bolsas.js';

const LIVE = new Set(['intro', 'shop', 'play']);
const busy = (btn) => { const run = getRun(); return run && LIVE.has(run.phase) && !confirmTap(btn, '¿Seguro? Pierdes la partida en curso'); };

/** Jugar la Fortuna del día y las partidas retadas con código. */
export function bindDaily() {
  $('f-daily').addEventListener('click', (e) => {
    const btn = e.target.closest('#f-daily-go');
    if (!btn || busy(btn)) return;
    const key = dailyKey(), d = dailySetup(key);
    beginRun(d.bolsaId, d.risk, null, { seed: d.seed, daily: key });
    playSfx('jUnlock');
    openSala();
  });
  $('f-seed').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = parseRunCode($('f-seed-code').value), btn = e.submitter || $('f-seed').querySelector('button');
    if (!code || !BOLSAS[code.bi]) { playSfx('denied'); $('f-seed-note').textContent = 'Ese código no vale: tiene la forma K3F9QZ-12.'; return; }
    const locked = codeLocked(code, getMeta());
    if (locked) { playSfx('denied'); $('f-seed-note').textContent = locked; return; }
    if (busy(btn)) return;
    beginRun(BOLSAS[code.bi].id, code.risk, null, { seed: code.seed, seeded: true });
    playSfx('jUnlock');
    openSala();
  });
}
