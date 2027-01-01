import { ActionTypes, Phases, Roles, type TRole } from '@/constants';
import { RoundRules } from '@/game';
import { describe, expect, test } from 'bun:test';
import { createVoteGame, oust, play } from '../helpers/game';

const FIVE: TRole[] = [
  Roles.CIVILIAN,
  Roles.CIVILIAN,
  Roles.CIVILIAN,
  Roles.CIVILIAN,
  Roles.UNDERCOVER,
];

describe('vote', () => {
  test('ousts the chosen player and announces it', () => {
    const state = oust(createVoteGame(FIVE), 'p1');

    expect(state.phase).toBe(Phases.ELIMINATION);
    expect(state.players[1].alive).toBe(false);
    expect(state.history).toEqual([
      { round: 1, playerId: 'p1', role: Roles.CIVILIAN, guess: null },
    ]);
  });

  test('refuses to oust an unknown or already ousted player', () => {
    const state = createVoteGame(FIVE);

    expect(() => {
      return oust(state, 'nobody');
    }).toThrow();

    const next = play(oust(state, 'p1'), { type: ActionTypes.NEXT_ROUND });

    expect(() => {
      return oust(play(next, { type: ActionTypes.START_VOTE }), 'p1');
    }).toThrow();
  });

  test('describe again returns to the same round without ousting anyone', () => {
    const before = createVoteGame([Roles.CIVILIAN, Roles.CIVILIAN, Roles.UNDERCOVER]);
    const state = play(before, { type: ActionTypes.DESCRIBE_AGAIN });

    expect(state.phase).toBe(Phases.DESCRIBE);
    expect(state.round).toBe(1);
    expect(RoundRules.getAlivePlayers({ state })).toHaveLength(3);
    expect(state.speakingOrder).toEqual(before.speakingOrder);
    expect(state.history).toEqual([]);
  });

  test('leaves ousted players out of later rounds', () => {
    const state = play(oust(createVoteGame(FIVE), 'p1'), { type: ActionTypes.NEXT_ROUND });

    expect(state.phase).toBe(Phases.DESCRIBE);
    expect(state.round).toBe(2);
    expect(state.speakingOrder).toEqual(['p0', 'p2', 'p3', 'p4']);
  });
});

describe('remaining infiltrators', () => {
  test('counts only the living ones per role', () => {
    const state = oust(
      createVoteGame([
        Roles.CIVILIAN,
        Roles.CIVILIAN,
        Roles.CIVILIAN,
        Roles.UNDERCOVER,
        Roles.UNDERCOVER,
        Roles.MR_WHITE,
      ]),
      'p3',
    );

    expect(RoundRules.getRemainingInfiltrators({ state })).toEqual({ undercover: 1, mrWhite: 1 });
  });
});
