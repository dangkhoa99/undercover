import { ConstClass, type TConstValue } from '@/common';

export class ActionTypes extends ConstClass {
  /** Commits a card pick once the player has seen their word. */
  static readonly CONFIRM_CARD = 'CONFIRM_CARD';
  static readonly START_VOTE = 'START_VOTE';
  /** Back to describing without ousting anyone, after a tie for example. */
  static readonly DESCRIBE_AGAIN = 'DESCRIBE_AGAIN';
  static readonly ELIMINATE = 'ELIMINATE';
  static readonly SUBMIT_GUESS = 'SUBMIT_GUESS';
  static readonly NEXT_ROUND = 'NEXT_ROUND';
}

export type TActionType = TConstValue<typeof ActionTypes>;
