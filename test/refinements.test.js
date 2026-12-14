import assert from 'node:assert/strict';
import { test } from 'node:test';
import { birthDateLimits, currentAge } from '../src/features/beneficiaries/birthDate.js';
import { arabicDigits, hideInternalIds } from '../src/shared/lib/identifiers.js';

test('age changes on the birthday and never advances a calendar-only date', () => {
  assert.equal(currentAge('2000-09-09', '2026-09-08'), 25);
  assert.equal(currentAge('2000-09-09', '2026-09-09'), 26);
  assert.equal(currentAge('2026-09-10', '2026-09-09'), null);
  assert.equal(currentAge('', '2026-09-09'), null);
});

test('date limits use the Gaza calendar and include every valid age through 125', () => {
  assert.deepEqual(birthDateLimits(new Date('2026-09-08T22:00:00Z')), {
    min: '1900-09-10', max: '2026-09-09',
  });
  assert.equal(birthDateLimits(new Date('2024-02-29T20:00:00Z')).min, '1898-03-01');
});

test('display sanitization hides full and shortened database identifiers', () => {
  assert.equal(hideInternalIds('Reference: 507f191e810c19729de860ea / …de860ea', 'Unavailable'), 'Reference: Unavailable / Unavailable');
  assert.equal(hideInternalIds('WAC-DEMO-019 / INV-2026-001', 'Unavailable'), 'WAC-DEMO-019 / INV-2026-001');
  assert.equal(arabicDigits('٩۹٠۰۰٠٠٠١'), '990000001');
});
