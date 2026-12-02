import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialRecords } from '../src/parameters.js';
import { filterRecords, orderRecords } from '../src/records.js';
import { loadRecords, saveRecords } from '../src/storage.js';

test('busca pela descrição sem distinguir maiúsculas e acentos e mantém a ordenação', () => {
  assert.deepEqual(filterRecords(initialRecords, '  FLEXIVEL  ').map(({ id }) => id), [3]);
  assert.deepEqual(filterRecords(initialRecords, 'MP-024'), []);
  assert.deepEqual(orderRecords(filterRecords(initialRecords, '')).map(({ id }) => id), [1, 3, 2]);
});

test('persiste inclusões, remoções e uma lista vazia entre carregamentos', () => {
  const cache = new Map();
  const storage = {
    getItem(key) { return cache.get(key) ?? null; },
    setItem(key, value) { cache.set(key, value); },
  };
  assert.deepEqual(loadRecords(storage), initialRecords);
  const custom = [...initialRecords.slice(1), { ...initialRecords[0], id: 4, description: 'Fita' }];
  assert.equal(saveRecords(custom, storage), true);
  assert.deepEqual(loadRecords(storage), custom);
  assert.equal(saveRecords([], storage), true);
  assert.deepEqual(loadRecords(storage), []);
});

test('dados malformados e bloqueios de armazenamento não travam a aplicação', () => {
  assert.deepEqual(loadRecords({ getItem: () => '}' }), initialRecords);
  assert.deepEqual(loadRecords({ getItem: () => '[{"quantity":"2"}]' }), initialRecords);
  const blocked = {
    getItem() { throw new Error('Bloqueado'); },
    setItem() { throw new Error('Bloqueado'); },
  };
  assert.deepEqual(loadRecords(blocked), initialRecords);
  assert.equal(saveRecords([], blocked), false);
});
