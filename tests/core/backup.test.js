import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateSave } from '../../src/storage/backup/validateSave.js';
import { migrate } from '../../src/storage/backup/migrate.js';
import { cleanStrings } from '../../src/storage/backup/cleanStrings.js';
import { FORMAT, VERSION } from '../../src/storage/backup/format.js';

const good = { format: FORMAT, version: VERSION, data: { identity: { name: 'Ana', photo: 'data:image/webp;base64,AAAA' }, records: {} } };

test('una copia válida pasa la validación', () => assert.equal(validateSave(good), null));
test('rechaza archivos ajenos', () => assert.ok(validateSave({ foo: 1 })));
test('rechaza versiones del futuro', () => assert.ok(validateSave({ ...good, version: VERSION + 1 })));
test('rechaza claves desconocidas', () => assert.ok(validateSave({ ...good, data: { hack: 1 } })));
test('rechaza fotos que no son imágenes', () => assert.ok(validateSave({ ...good, data: { identity: { photo: 'javascript:alert(1)' } } })));
test('migrar la versión actual no cambia nada', () => assert.deepEqual(migrate(good.data, VERSION), good.data));
test('rechaza fotos con algo más que base64 (no pueden romper el CSS de la insignia)', () =>
  assert.ok(validateSave({ ...good, data: { identity: { photo: 'data:image/png;base64,AA") ; background:url(x' } } })));
test('una copia de fuera nunca trae HTML en sus textos', () => {
  const evil = { records: { marathon: [{ value: '<img src=x onerror=alert(1)>', date: '<b>hoy</b>' }] }, identity: { name: 'Ana <3', photo: null } };
  const out = cleanStrings(evil);
  assert.equal(JSON.stringify(out).includes('<'), false);
  assert.equal(out.records.marathon[0].date, 'bhoy/b');
  assert.equal(out.identity.photo, null);
});
