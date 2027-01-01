import { ConstClass } from '@/common';
import { describe, expect, test } from 'bun:test';

class Sides extends ConstClass {
  static readonly GOOD = 'GOOD';
  static readonly EVIL = 'EVIL';
  static readonly SEATS = 5;
}

describe('ConstClass', () => {
  test('lists the string values of the class in their order', () => {
    expect(Sides.values()).toEqual(['GOOD', 'EVIL']);
  });

  test.each(['good', 'SEATS', 5, null, undefined])('refuses %p', (value) => {
    expect(Sides.isValid(value)).toBe(false);
  });

  test('accepts a value of the class', () => {
    expect(Sides.isValid('EVIL')).toBe(true);
  });
});
