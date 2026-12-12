import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createPointerSlot } from '../../src/input/gestures/pointerSlot.js';

const ev = (pointerId, timeStamp, isPrimary = true) => ({ pointerId, timeStamp, isPrimary });

test('un dedo coge la zona y un segundo dedo a la vez no se la quita', () => {
  const s = createPointerSlot();
  assert.ok(s.claim(ev(1, 0), 'partida'));
  assert.equal(s.claim(ev(2, 50, false), 'partida'), false);
  assert.ok(s.owns(ev(1, 60)));
  assert.equal(s.owns(ev(2, 60)), false);
});

test('si se pierde el final de un toque, el siguiente toque principal manda (el táctil nunca se queda muerto)', () => {
  const s = createPointerSlot();
  s.claim(ev(1, 0), 'partida'); // nunca llega su pointerup ni su pointercancel
  assert.ok(s.claim(ev(2, 4000), 'partida'), 'un toque nuevo con la pantalla libre sustituye al colgado');
  assert.ok(s.owns(ev(2, 4010)));
  assert.equal(s.owns(ev(1, 4020)), false, 'el dedo viejo ya no mueve nada');
});

test('un dedo colgado de otra partida o muy antiguo tampoco bloquea un segundo dedo', () => {
  const s = createPointerSlot({ maxMs: 1000 });
  s.claim(ev(1, 0), 'nivel 13');
  assert.ok(s.claim(ev(2, 10, false), 'nivel 14'));
  s.claim(ev(3, 20), 'nivel 14');
  assert.ok(s.claim(ev(4, 2000, false), 'nivel 14'));
});

test('al soltar la zona queda libre', () => {
  const s = createPointerSlot();
  s.claim(ev(1, 0));
  s.free();
  assert.equal(s.busy, false);
  assert.equal(s.owns(ev(1, 10)), false);
  assert.ok(s.claim(ev(5, 20, false)));
});
