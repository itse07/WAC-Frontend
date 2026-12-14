import { arabicDigits } from '@/shared/lib/identifiers';

export function defaultValue(spec, initial) {
  const value = initial[spec.name];
  if (spec.multi) return value ?? [];
  if (value == null) return '';
  if (spec.type === 'date') return String(value).slice(0, 10);
  if (spec.type === 'datetime-local') {
    const date = new Date(value);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  }
  return String(value);
}

function encode(spec, value) {
  if (spec.boolean) return value === 'true';
  if (spec.type === 'decimal' || spec.name === 'nationalId') return arabicDigits(value).replace('٫', '.');
  if (spec.type === 'number') return Number(value);
  if (spec.type === 'datetime-local') return new Date(value).toISOString();
  return value;
}

export function getPayload(operation, values, initial) {
  const body = { ...operation.body };
  for (const spec of operation.fields) {
    if (spec.local || (spec.when && !spec.when(values))) continue;
    const raw = values[spec.name];
    const value = typeof raw === 'string' && spec.type !== 'password' ? raw.trim() : raw;
    if (operation.partial && JSON.stringify(value) === JSON.stringify(initial[spec.name])) continue;
    if (value === '' || value == null) {
      if (operation.partial && spec.nullable) body[spec.name] = null;
      continue;
    }
    body[spec.name] = encode(spec, value);
  }
  return operation.prepare?.(body, values, initial) ?? body;
}
