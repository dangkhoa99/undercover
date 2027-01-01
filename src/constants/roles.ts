import { ConstClass, type TConstValue } from '@/common';

/** The number is the role's sort order and part of the stored value and of its text keys. */
export class Roles extends ConstClass {
  static readonly CIVILIAN = '000_CIVILIAN';
  static readonly UNDERCOVER = '100_UNDERCOVER';
  static readonly MR_WHITE = '200_MR_WHITE';
}

export type TRole = TConstValue<typeof Roles>;

export interface IRoleConfig {
  undercover: number;
  mrWhite: number;
}

export class RoleSetupProblems extends ConstClass {
  static readonly PLAYER_COUNT = 'PLAYER_COUNT';
  static readonly INVALID_NUMBER = 'INVALID_NUMBER';
  static readonly NO_INFILTRATOR = 'NO_INFILTRATOR';
  /** Civilians would be outnumbered by infiltrators. */
  static readonly TOO_MANY_INFILTRATORS = 'TOO_MANY_INFILTRATORS';
  /** A single infiltrator role would make up half the table or more. */
  static readonly TOO_MANY_OF_ROLE = 'TOO_MANY_OF_ROLE';
}

export type TRoleSetupProblem = TConstValue<typeof RoleSetupProblems>;

export class RoleLimits {
  static readonly MIN_INFILTRATORS = 1;
  /** Infiltrators may be at most this fraction (1/n) of the table. */
  static readonly INFILTRATOR_DIVISOR = 2;

  static readonly SUGGESTED: Partial<Record<number, Readonly<IRoleConfig>>> = {
    3: { undercover: 1, mrWhite: 0 },
    4: { undercover: 1, mrWhite: 0 },
    5: { undercover: 1, mrWhite: 1 },
    6: { undercover: 1, mrWhite: 1 },
    7: { undercover: 1, mrWhite: 1 },
    8: { undercover: 2, mrWhite: 1 },
    9: { undercover: 2, mrWhite: 1 },
    10: { undercover: 2, mrWhite: 1 },
    11: { undercover: 2, mrWhite: 1 },
    12: { undercover: 2, mrWhite: 1 },
    13: { undercover: 3, mrWhite: 1 },
    14: { undercover: 3, mrWhite: 1 },
    15: { undercover: 3, mrWhite: 2 },
    16: { undercover: 3, mrWhite: 2 },
    17: { undercover: 3, mrWhite: 2 },
    18: { undercover: 3, mrWhite: 2 },
    19: { undercover: 4, mrWhite: 2 },
    20: { undercover: 4, mrWhite: 2 },
  };
}

/** Text colour class of a role. */
export class RoleClasses {
  static readonly TEXT: Record<TRole, string> = {
    [Roles.CIVILIAN]: 'text-civilian',
    [Roles.UNDERCOVER]: 'text-undercover',
    [Roles.MR_WHITE]: 'text-mrwhite',
  };
}

/** Points every player of a role gets when their side wins. */
export class RolePoints {
  static readonly BY_ROLE: Record<TRole, number> = {
    [Roles.CIVILIAN]: 3,
    [Roles.UNDERCOVER]: 9,
    [Roles.MR_WHITE]: 7,
  };
}
