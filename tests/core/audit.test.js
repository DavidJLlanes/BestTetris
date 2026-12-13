import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODES } from '../../src/modes/registry.js';
import { createGame } from '../../src/core/game/createGame.js';
import { isEndless } from '../../src/app/isEndless.js';
import { toastIcon } from '../../src/ui/toastIcon.js';
import { fx } from '../../src/effects/state.js';
import { floatText } from '../../src/effects/floatText.js';
import { resetEffects } from '../../src/effects/resetEffects.js';

test('solo Zen y Deriva son partidas sin final (se terminan desde la pausa)', () => {
  const endless = MODES.filter((m) => isEndless(createGame(m))).map((m) => m.id).sort();
  assert.deepEqual(endless, ['drift', 'zen']);
});

test('un aviso sin logro (subir de nivel, «Actualizado») no pide ninguna imagen', () => {
  assert.equal(toastIcon({ icon: 7 }), '7');
  assert.ok(!toastIcon({ icon: '★' }).includes('img'));
  assert.ok(toastIcon({ id: 'b2b' }).includes('assets/achievements/b2b.webp'));
});

test('dos rótulos a la vez no se pintan uno encima del otro', () => {
  resetEffects();
  floatText('ESCENA', 'Caos', '#fff', 0.9, -1.2);
  floatText('SENCILLA', '+100');
  floatText('¡BUM!', '');
  const [a, b, c] = fx.texts.map((t) => t.offset);
  assert.ok(Math.abs(a - b) >= 2.2 && Math.abs(b - c) >= 2.2 && Math.abs(a - c) >= 2.2);
  resetEffects();
});

test('las constelaciones de base plana (I O J L) solo dan esas cuatro piezas', async () => {
  const { ALL_LEVELS } = await import('../../src/journey/catalog.js');
  const { makeLevelMode } = await import('../../src/journey/mode/makeLevelMode.js');
  for (const level of ALL_LEVELS.filter((l) => l.spec.rules && l.spec.rules.pieces === 'IOJL')) {
    const g = createGame(makeLevelMode(level));
    const seen = new Set(Array.from({ length: 60 }, () => g.next()));
    assert.deepEqual([...seen].sort(), ['I', 'J', 'L', 'O'], level.id);
  }
  assert.ok(ALL_LEVELS.some((l) => l.spec.rules && l.spec.rules.pieces === 'IOJL'));
});
