import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findTrim } from '../../src/audio/custom/analyze/findTrim.js';
import { loudness } from '../../src/audio/custom/analyze/loudness.js';
import { estimateBeat } from '../../src/audio/custom/analyze/estimateBeat.js';
import { slotName } from '../../src/audio/custom/slotName.js';
import { validateFile } from '../../src/audio/custom/validateFile.js';
import { CUSTOM_GUIDE } from '../../src/config/music/customGuide.js';
import { MUSIC_LISTS } from '../../src/config/music/lists.js';

const RATE = 22050;

test('cada lista tiene su guía para la música propia', () => {
  MUSIC_LISTS.forEach((l) => assert.ok(CUSTOM_GUIDE[l.id] && CUSTOM_GUIDE[l.id].tip, l.id));
});

test('recorta el silencio del principio y del final', () => {
  const x = new Float32Array(RATE * 10);
  for (let i = RATE * 2; i < RATE * 8; i++) x[i] = Math.sin(i / 5) * 0.5;
  const { start, end } = findTrim(x, RATE);
  assert.ok(Math.abs(start - 2) < 0.05, `start ${start}`);
  assert.ok(Math.abs(end - 8) < 0.1, `end ${end}`);
});

test('sonoridad: un seno de 1 kHz a -20 dBFS da unos -23 LUFS por canal', () => {
  const x = new Float32Array(RATE * 5);
  for (let i = 0; i < x.length; i++) x[i] = 0.1 * Math.sin(2 * Math.PI * 1000 * i / RATE);
  assert.ok(Math.abs(loudness([x], RATE) + 23) < 0.6);
  assert.ok(Math.abs(loudness([x, x], RATE) + 20) < 0.6); // dos canales suman 3 dB
});

test('encuentra el tempo de un ritmo de bombo', () => {
  const x = new Float32Array(RATE * 90), bpm = 127.3;
  for (let b = 1; b < 89; b += 60 / bpm) { const s = Math.round(b * RATE); for (let i = 0; i < 2000; i++) x[s + i] += Math.sin(i * 0.05) * Math.exp(-i / 400) * 0.8; }
  const r = estimateBeat(x, RATE, 5);
  assert.ok(Math.abs(r.bpm - bpm) < 0.3, `bpm ${r.bpm}`);
});

test('sin ritmo claro no inventa tempo', () => {
  assert.equal(estimateBeat(new Float32Array(RATE * 60), RATE, 0).bpm, null);
});

test('título desde el nombre del archivo', () => {
  assert.equal(slotName('01_Mi tema rápido.mp3'), 'Mi tema rápido');
  assert.equal(slotName('02 - Noche de neón.MP3'), 'Noche de neón');
});

test('rechaza lo que no es audio o pesa demasiado', () => {
  assert.match(validateFile({ name: 'notas.txt', type: 'text/plain', size: 5000 }), /no es un archivo de audio/);
  assert.match(validateFile({ name: 'a.mp3', type: 'audio/mpeg', size: 11 * 1048576 }), /máximo/);
  assert.equal(validateFile({ name: 'a.ogg', type: '', size: 3 * 1048576 }), null);
});
