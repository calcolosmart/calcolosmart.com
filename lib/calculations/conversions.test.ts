import test from 'node:test';
import assert from 'node:assert/strict';
import {
  kgToLbs,
  lbsToKg,
  cmToInches,
  inchesToCm,
  kmToMiles,
  milesToKm,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  litersToUsGallons,
  usGallonsToLiters,
  convertCurrency,
} from './conversions';

test('kg and lbs conversions', () => {
  const lbs = kgToLbs(1);
  assert.equal(Number(lbs.toFixed(2)), 2.2);
  const kg = lbsToKg(lbs);
  assert.equal(Number(kg.toFixed(2)), 1);
});

test('cm and inches conversions', () => {
  assert.equal(cmToInches(2.54), 1);
  assert.equal(inchesToCm(1), 2.54);
});

test('km and miles conversions', () => {
  assert.equal(kmToMiles(1.609344), 1);
  assert.equal(milesToKm(1), 1.6093);
});

test('Celsius and Fahrenheit conversions', () => {
  assert.equal(celsiusToFahrenheit(0), 32);
  assert.equal(celsiusToFahrenheit(100), 212);
  assert.equal(fahrenheitToCelsius(32), 0);
  assert.equal(fahrenheitToCelsius(212), 100);
});

test('Liters and Gallons conversions', () => {
  const gal = litersToUsGallons(3.78541);
  assert.equal(Number(gal.toFixed(2)), 1);
  assert.equal(Number(usGallonsToLiters(1).toFixed(2)), 3.79);
});

test('Currency conversion EUR to USD', () => {
  const conv = convertCurrency(100, 'EUR', 'USD');
  assert.equal(conv.result, 108.5);
});
