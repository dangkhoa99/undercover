import { NameProblems } from '@/constants';
import { NameRules } from '@/game';
import { describe, expect, test } from 'bun:test';

describe('player names', () => {
  test('accept a fresh name', () => {
    expect(NameRules.getProblem({ name: 'Anna', takenNames: ['Bob'] })).toBeNull();
  });

  test('refuse blank names, ignoring surrounding spaces', () => {
    expect(NameRules.getProblem({ name: '   ', takenNames: [] })).toBe(NameProblems.EMPTY);
  });

  test('refuse duplicates regardless of case and spaces', () => {
    expect(NameRules.getProblem({ name: ' anna ', takenNames: ['Anna'] })).toBe(
      NameProblems.DUPLICATE,
    );
  });
});
