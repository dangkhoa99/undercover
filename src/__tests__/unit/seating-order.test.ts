import { ActionTypes, Roles } from '@/constants';
import { type IGameState, RoundRules } from '@/game';
import { describe, expect, test } from 'bun:test';
import { createVoteGame, oust, play } from '../helpers/game';

const ids = (state: IGameState) => {
  return RoundRules.getSeatingOrder({ state }).map((player) => {
    return player.id;
  });
};

describe('seating order', () => {
  test('follows the speaking order and keeps a player ousted mid-round in place', () => {
    const state = createVoteGame([
      Roles.CIVILIAN,
      Roles.CIVILIAN,
      Roles.CIVILIAN,
      Roles.UNDERCOVER,
    ]);
    const before = ids(state);

    expect(before).toEqual(state.speakingOrder);
    expect(ids(oust(state, before[1]))).toEqual(before);
  });

  test('moves players ousted in earlier rounds behind the living ones', () => {
    const state = createVoteGame([
      Roles.CIVILIAN,
      Roles.CIVILIAN,
      Roles.CIVILIAN,
      Roles.CIVILIAN,
      Roles.UNDERCOVER,
    ]);
    const ousted = state.speakingOrder[0];
    const next = play(oust(state, ousted), { type: ActionTypes.NEXT_ROUND });

    expect(ids(next).at(-1)).toBe(ousted);
    expect(ids(next).slice(0, -1)).toEqual(next.speakingOrder);
  });
});
