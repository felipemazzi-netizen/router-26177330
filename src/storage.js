import { initialRecords, units } from './parameters.js';

const storageKey = 'almoxarifado-itens-26177330';

function isRecord(record) {
  return record !== null && typeof record === 'object'
    && Number.isSafeInteger(record.id)
    && typeof record.description === 'string' && record.description.trim() !== ''
    && Number.isFinite(record.quantity)
    && units.includes(record.unit)
    && typeof record.code === 'string' && record.code.trim() !== '';
}

export function loadRecords(storage) {
  try {
    const target = storage ?? globalThis.localStorage;
    const stored = JSON.parse(target.getItem(storageKey));
    if (Array.isArray(stored) && stored.every(isRecord)) return stored;
  } catch {
    // O navegador pode bloquear armazenamento ou conter dados inválidos.
  }
  return initialRecords;
}

export function saveRecords(records, storage) {
  try {
    const target = storage ?? globalThis.localStorage;
    target.setItem(storageKey, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}
