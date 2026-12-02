export function normalizeRecord(fields) {
  const { description, quantity, unit, code } = fields;
  if (!description.trim() || !quantity.trim() || !unit || !code.trim() || !Number.isFinite(Number(quantity))) {
    return null;
  }
  const capitalized = description.trim().replace(/(^|\s)(\p{L})/gu, (_, before, letter) =>
    before + letter.toLocaleUpperCase('pt-BR'),
  );
  return { description: capitalized, quantity: Number(quantity), unit, code: code.trim() };
}

export function orderRecords(records) {
  return [...records].sort((left, right) => right.quantity - left.quantity);
}

function normalizeSearch(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');
}

export function filterRecords(records, query) {
  const term = normalizeSearch(query.trim());
  return records.filter((record) => normalizeSearch(record.description).includes(term));
}
