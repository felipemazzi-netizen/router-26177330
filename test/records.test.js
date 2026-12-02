import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeRecord, orderRecords } from '../src/records.js';

test('B3 capitaliza o começo de cada palavra e rejeita campo vazio', () => {
  const item = { description: '  óleo técnico   puro  ', quantity: '4', unit: 'kg', code: 'P4' };
  assert.equal(normalizeRecord(item).description, 'Óleo Técnico   Puro');
  assert.equal(normalizeRecord({ ...item, quantity: ' ' }), null);
});

test('C5 ordena por quantidade decrescente sem alterar o estado de origem', () => {
  const source = [{ quantity: 1 }, { quantity: 8 }, { quantity: 3 }];
  assert.deepEqual(orderRecords(source).map((item) => item.quantity), [8, 3, 1]);
  assert.equal(source[0].quantity, 1);
});
