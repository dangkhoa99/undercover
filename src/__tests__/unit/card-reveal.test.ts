import { ActionTypes, Phases, Roles, type TRole } from '@/constants';
import { describe, expect, test } from 'bun:test';
import { createDealtGame, firstRng, play } from '../helpers/game';

const ROLES: TRole[] = [Roles.CIVILIAN, Roles.CIVILIAN, Roles.CIVILIAN, Roles.UNDERCOVER];

const pick = (playerId: string, name: string) => {
  return { type: ActionTypes.CONFIRM_CARD, playerId, name } as const;
};

describe('card reveal', () => {
  test('lets cards be picked in any order and starts describing after the last one', () => {
    let state = createDealtGame(ROLES);

    for (const id of ['p2', 'p0', 'p3']) {
      state = play(state, pick(id, id.toUpperCase()));
      expect(state.phase).toBe(Phases.REVEAL);
    }

    state = play(state, pick('p1', 'One'), () => {
      return 0.5;
    });

    expect(state.phase).toBe(Phases.DESCRIBE);
    expect(state.round).toBe(1);
    expect(state.players[2].name).toBe('P2');
    expect(state.speakingOrder).toEqual(['p2', 'p3', 'p0', 'p1']);
  });

  test.each([0, 0.24, 0.25, 0.5, 0.74, 0.99])('never lets Mr. White open, random %p', (value) => {
    const rng = () => {
      return value;
    };

    let state = createDealtGame([Roles.MR_WHITE, Roles.CIVILIAN, Roles.UNDERCOVER, Roles.CIVILIAN]);

    for (const seat of [0, 1, 2, 3]) {
      state = play(state, pick(`p${seat}`, `P${seat}`), rng);
    }

    expect(state.phase).toBe(Phases.DESCRIBE);
    expect(state.speakingOrder[0]).not.toBe('p0');
    expect([...state.speakingOrder].sort()).toEqual(['p0', 'p1', 'p2', 'p3']);
  });

  test('trims names and refuses empty or taken ones', () => {
    let state = play(createDealtGame(ROLES), pick('p0', '  Anna '));

    expect(state.players[0].name).toBe('Anna');
    expect(() => {
      return play(state, pick('p1', '   '));
    }).toThrow();
    expect(() => {
      return play(state, pick('p1', 'ANNA'));
    }).toThrow();

    state = play(state, pick('p1', 'Player 3'), firstRng);

    expect(state.players[1].name).toBe('Player 3');
  });

  test('refuses the same card twice or an unknown card', () => {
    const state = play(createDealtGame(ROLES), pick('p0', 'A'));

    expect(() => {
      return play(state, pick('p0', 'B'));
    }).toThrow();
    expect(() => {
      return play(state, pick('p9', 'B'));
    }).toThrow();
  });
});
