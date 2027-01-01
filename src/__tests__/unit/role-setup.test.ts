import { ApplicationError } from '@/common';
import { RoleSetupProblems } from '@/constants';
import { RoleSetup } from '@/game';
import { describe, expect, test } from 'bun:test';

const problemOf = (playerCount: number, undercover: number, mrWhite: number) => {
  return RoleSetup.getProblem({ playerCount, roleConfig: { undercover, mrWhite } });
};

// [players, undercover, Mr. White], the table of PLAN.md section 1.
const SUGGESTED = [
  [3, 1, 0],
  [4, 1, 0],
  [5, 1, 1],
  [6, 1, 1],
  [7, 1, 1],
  [8, 2, 1],
  [9, 2, 1],
  [10, 2, 1],
  [11, 2, 1],
  [12, 2, 1],
  [13, 3, 1],
  [14, 3, 1],
  [15, 3, 2],
  [16, 3, 2],
  [17, 3, 2],
  [18, 3, 2],
  [19, 4, 2],
  [20, 4, 2],
];

// Combos observed in the original app (players, undercover, Mr. White).
const ALLOWED = [
  [3, 1, 0],
  [3, 0, 1],
  [4, 1, 0],
  [4, 1, 1],
  [4, 0, 1],
  [5, 1, 1],
  [5, 0, 2],
  [5, 2, 0],
  [6, 0, 1],
  [6, 0, 2],
  [6, 1, 2],
  [6, 2, 1],
  [6, 2, 0],
  [8, 3, 0],
  [8, 0, 3],
  [8, 3, 1],
  [8, 1, 3],
];

const BLOCKED = [
  [7, 2, 2],
  [7, 4, 0],
  [6, 3, 0],
  [6, 0, 3],
  [3, 1, 1],
];

describe('suggested roles', () => {
  test.each(SUGGESTED)('%i players: %i undercover, %i Mr. White', (playerCount, uc, mw) => {
    expect(RoleSetup.getSuggested({ playerCount })).toEqual({ undercover: uc, mrWhite: mw });
    expect(problemOf(playerCount, uc, mw)).toBeNull();
  });

  test.each([2, 21, 3.5])('are refused for %p players', (playerCount) => {
    expect(() => {
      return RoleSetup.getSuggested({ playerCount });
    }).toThrow(ApplicationError);
  });
});

describe('role config', () => {
  test.each(ALLOWED)('%i players, %i undercover, %i Mr. White is allowed', (n, u, w) => {
    expect(problemOf(n, u, w)).toBeNull();
  });

  test.each(BLOCKED)('%i players, %i undercover, %i Mr. White is refused', (n, u, w) => {
    expect(problemOf(n, u, w)).not.toBeNull();
  });

  // [players, most infiltrators, most of one role]
  test.each([
    [3, 1, 1],
    [4, 2, 1],
    [7, 3, 3],
    [8, 4, 3],
    [19, 9, 9],
    [20, 10, 9],
  ])('%i players take up to %i infiltrators and %i of one role', (n, infiltrators, perRole) => {
    const rest = infiltrators - perRole;

    expect(RoleSetup.getLimits({ playerCount: n })).toEqual({ infiltrators, perRole });
    expect(problemOf(n, perRole, rest)).toBeNull();
    expect(problemOf(n, perRole, rest + 1)).toBe(RoleSetupProblems.TOO_MANY_INFILTRATORS);

    if (perRole < infiltrators) {
      expect(problemOf(n, perRole + 1, 0)).toBe(RoleSetupProblems.TOO_MANY_OF_ROLE);
      expect(problemOf(n, 0, perRole + 1)).toBe(RoleSetupProblems.TOO_MANY_OF_ROLE);
    }
  });

  test('needs at least one infiltrator', () => {
    expect(problemOf(5, 0, 0)).toBe(RoleSetupProblems.NO_INFILTRATOR);
  });

  test('refuses fractional or negative counts', () => {
    expect(problemOf(5, 1.5, 0)).toBe(RoleSetupProblems.INVALID_NUMBER);
    expect(problemOf(5, -1, 2)).toBe(RoleSetupProblems.INVALID_NUMBER);
    expect(problemOf(5, 1, -1)).toBe(RoleSetupProblems.INVALID_NUMBER);
  });

  test('refuses player counts outside 3 to 20', () => {
    expect(problemOf(2, 1, 0)).toBe(RoleSetupProblems.PLAYER_COUNT);
    expect(problemOf(21, 1, 0)).toBe(RoleSetupProblems.PLAYER_COUNT);
    expect(problemOf(3, 1, 0)).toBeNull();
    expect(problemOf(20, 1, 0)).toBeNull();
  });

  test.each([
    [0, 3],
    [3, 3],
    [12, 12],
    [25, 20],
  ])('a group of %i sits at a table of %i', (memberCount, playerCount) => {
    expect(RoleSetup.toPlayerCount({ memberCount })).toBe(playerCount);
  });
});
