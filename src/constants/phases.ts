import { ConstClass, type TConstValue } from '@/common';

export class Phases extends ConstClass {
  /** Players pick a card each, in any order, enter their name and see their word. */
  static readonly REVEAL = 'REVEAL';
  /** Everyone describes their word in speaking order. Discussion happens out loud. */
  static readonly DESCRIBE = 'DESCRIBE';
  /** The group points fingers at once; the host ousts the chosen player. */
  static readonly VOTE = 'VOTE';
  /** Mr. White was ousted and gets one guess at the civilian word. */
  static readonly GUESS = 'GUESS';
  /** Announces who was ousted; the game goes on. */
  static readonly ELIMINATION = 'ELIMINATION';
  static readonly FINISHED = 'FINISHED';
}

export type TPhase = TConstValue<typeof Phases>;

/** Winning side. `MR_WHITE` means Mr. White guessed the civilian word. */
export class Teams extends ConstClass {
  static readonly CIVILIANS = 'CIVILIANS';
  static readonly INFILTRATORS = 'INFILTRATORS';
  static readonly MR_WHITE = 'MR_WHITE';
}

export type TTeam = TConstValue<typeof Teams>;
