import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePercentageOf,
  calculateWhatPercentage,
  calculatePercentageChange,
  calculateOriginalValue,
} from './percentage';

test('calculatePercentageOf computes 20% of 150', () => {
  const res = calculatePercentageOf(20, 150);
  assert.equal(res.value, 30);
  assert.equal(res.formula, '(150 × 20) / 100');
});

test('calculateWhatPercentage computes percentage of 25 in 200', () => {
  const res = calculateWhatPercentage(25, 200);
  assert.equal(res.value, 12.5);
});

test('calculatePercentageChange computes increase and decrease', () => {
  const inc = calculatePercentageChange(100, 125);
  assert.equal(inc.value, 25);
  const dec = calculatePercentageChange(100, 80);
  assert.equal(dec.value, -20);
});

test('calculateOriginalValue computes original value accurately', () => {
  const orig = calculateOriginalValue(80, -20);
  assert.equal(orig.value, 100);
});
