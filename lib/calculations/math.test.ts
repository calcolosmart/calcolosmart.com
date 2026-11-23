import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDiscount,
  calculateMultipleDiscounts,
  addVat,
  removeVat,
  calculateArithmeticMean,
  calculateWeightedMean,
  operateFractions,
  solveProportion,
} from './math';

test('calculateDiscount works for 100 with 20% discount', () => {
  const res = calculateDiscount(100, 20);
  assert.equal(res.finalPrice, 80);
  assert.equal(res.discountAmount, 20);
});

test('calculateMultipleDiscounts works for 100 with 20% then 10%', () => {
  const res = calculateMultipleDiscounts(100, [20, 10]);
  assert.equal(res.finalPrice, 72);
  assert.equal(res.totalSaved, 28);
  assert.equal(res.effectiveDiscountRate, 28);
});

test('addVat and removeVat accurately calculate Italian 22% VAT', () => {
  const add = addVat(100, 22);
  assert.equal(add.grossAmount, 122);
  assert.equal(add.vatAmount, 22);

  const rem = removeVat(122, 22);
  assert.equal(rem.taxableAmount, 100);
  assert.equal(rem.vatAmount, 22);
});

test('calculateArithmeticMean and weighted mean', () => {
  const mean = calculateArithmeticMean([10, 20, 30, 40]);
  assert.equal(mean.arithmeticMean, 25);
  assert.equal(mean.median, 25);

  const weighted = calculateWeightedMean([
    { value: 28, weight: 6 },
    { value: 30, weight: 12 },
  ]);
  // (28*6 + 30*12) / 18 = (168 + 360) / 18 = 528 / 18 = 29.3333
  assert.equal(Number(weighted.weightedMean.toFixed(2)), 29.33);
});

test('operateFractions addition and division', () => {
  const sum = operateFractions({ numerator: 1, denominator: 2 }, { numerator: 1, denominator: 3 }, '+');
  assert.deepEqual(sum.simplified, { numerator: 5, denominator: 6 });

  const div = operateFractions({ numerator: 3, denominator: 4 }, { numerator: 2, denominator: 5 }, '/');
  // (3/4) / (2/5) = 15/8
  assert.deepEqual(div.simplified, { numerator: 15, denominator: 8 });
});

test('solveProportion solves for unknown value', () => {
  // 2 : 4 = 6 : x => x = 12
  const prop = solveProportion(2, 4, 6, null);
  assert.equal(prop.resultValue, 12);
  assert.equal(prop.missingTerm, 'D');
});
