import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAge,
  calculateDaysBetween,
  addTimeToDate,
  calculateWorkingDays,
  calculateShiftHours,
  calculateWeeksBetween,
  getEasterSunday,
  getItalianHolidays,
} from './datetime';

test('getEasterSunday calculates Easter for 2026', () => {
  const easter2026 = getEasterSunday(2026);
  // Easter 2026 is April 5, 2026
  assert.equal(easter2026.getUTCMonth(), 3); // 3 = April (0-indexed)
  assert.equal(easter2026.getUTCDate(), 5);
});

test('getItalianHolidays returns 11 national holidays', () => {
  const holidays = getItalianHolidays(2026);
  assert.equal(holidays.length, 11);
  assert.ok(holidays.some((h) => h.name === 'Festa della Repubblica'));
});

test('calculateAge computes exact age and countdown', () => {
  const age = calculateAge('1990-05-15', '2026-11-05');
  assert.equal(age.years, 36);
  assert.equal(age.months, 5);
  assert.ok(age.totalDays > 13000);
});

test('calculateDaysBetween computes interval', () => {
  const diff = calculateDaysBetween('2026-01-01', '2026-01-11', false);
  assert.equal(diff.totalDays, 10);
  assert.equal(diff.weeks, 1);
  assert.equal(diff.remainingDays, 3);
});

test('addTimeToDate adds 30 days', () => {
  const future = addTimeToDate('2026-01-01', 30, 'days');
  assert.ok(future.formattedItalian.includes('2026'));
});

test('calculateWorkingDays excludes weekends and holidays', () => {
  // Jan 1 to Jan 7, 2026:
  // Jan 1 (Thu, Holiday)
  // Jan 2 (Fri, Working)
  // Jan 3 (Sat, Weekend)
  // Jan 4 (Sun, Weekend)
  // Jan 5 (Mon, Working)
  // Jan 6 (Tue, Holiday - Epifania)
  // Jan 7 (Wed, Working)
  const res = calculateWorkingDays('2026-01-01', '2026-01-07', true);
  assert.equal(res.totalCalendarDays, 7);
  assert.equal(res.workingDays, 3);
  assert.equal(res.weekendDays, 2);
  assert.equal(res.holidaysCount, 2);
});

test('calculateShiftHours calculates 9 to 18 with 60m break', () => {
  const shift = calculateShiftHours('09:00', '18:00', 60, 15);
  assert.equal(shift.hours, 8);
  assert.equal(shift.minutes, 0);
  assert.equal(shift.decimalHours, 8);
  assert.equal(shift.estimatedEarnings, 120);
});

test('calculateWeeksBetween calculates weeks and days', () => {
  const res = calculateWeeksBetween('2026-01-01', '2026-01-22');
  assert.equal(res.completeWeeks, 3);
  assert.equal(res.remainingDays, 0);
});
