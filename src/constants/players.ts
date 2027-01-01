import { ConstClass, type TConstValue } from '@/common';

export class PlayerLimits {
  static readonly MIN = 3;
  static readonly MAX = 20;
  static readonly DEFAULT = 8;
}

/** What a seat is called until its player picks a card. */
export class PlayerDefaults {
  static readonly ID_PREFIX = 'p';
  static readonly NAME_PREFIX = 'Player';
}

export class NameProblems extends ConstClass {
  static readonly EMPTY = 'EMPTY';
  static readonly DUPLICATE = 'DUPLICATE';
}

export type TNameProblem = TConstValue<typeof NameProblems>;

export class NameLimits {
  static readonly PLAYER = 20;
  static readonly GROUP = 30;
}
