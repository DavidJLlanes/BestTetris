import { $ } from '../../../util/dom.js';
import { onOpen, pushOverlay } from '../../../ui/overlays.js';
import { playSfx } from '../../../audio/index.js';
import { getMeta, getRun } from '../../run/fortunaStore.js';
import { beginRun } from '../../flow/beginRun.js';
import { openSala } from '../../flow/openSala.js';
import { confirmTap } from '../confirmTap.js';
import { challengesOpen } from '../../unlock/challengesOpen.js';
import { renderChallenges } from './renderChallenges.js';
import { renderStats } from '../stats/renderStats.js';

const LIVE = new Set(['intro', 'shop', 'play']);

/** Botones de desafíos y récords del inicio, y la lista para empezar un desafío. */
export function bindChallenges() {
  onOpen('ov-fchall', renderChallenges);
  onOpen('ov-fstats', renderStats);
  $('f-stats').addEventListener('click', () => { playSfx('ui'); pushOverlay('ov-fstats'); });
  $('f-chall').addEventListener('click', () => {
    if (!challengesOpen(getMeta())) { playSfx('denied'); return; }
    playSfx('ui');
    pushOverlay('ov-fchall');
  });
  $('fch-grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-chall]');
    if (!b) return;
    const run = getRun();
    if (run && LIVE.has(run.phase) && !confirmTap(b, '¿Seguro? Pierdes la partida en curso')) return;
    beginRun('clasica', 1, b.dataset.chall);
    playSfx('jUnlock');
    openSala();
  });
}
