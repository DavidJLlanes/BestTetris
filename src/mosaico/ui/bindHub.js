import { $ } from '../../util/dom.js';
import { onOpen } from '../../ui/overlays.js';
import { menuChord } from '../../audio/index.js';
import { renderHub } from './renderHub.js';
import { startMosaico } from '../flow/startMosaico.js';

/** Botones del inicio de Mosaico. */
export function bindHub() {
  onOpen('ov-mosaico', renderHub);
  $('mz-free-go').addEventListener('click', () => { menuChord(); startMosaico('free'); });
}
