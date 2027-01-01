import { ActionTypes, Phases, Roles, Teams, type TRole } from '@/constants';
import { type IPlayer, ScoreRules, WinRules } from '@/game';
import { describe, expect, test } from 'bun:test';
import { createVoteGame, oust, play } from '../helpers/game';

const player = (id: string, role: TRole, alive = true): IPlayer => {
  return { id, name: id, role, word: 'x', alive, revealed: true };
};

describe('win conditions', () => {
  test('civilians win when the last infiltrator is ousted', () => {
    const state = oust(
      createVoteGame([Roles.CIVILIAN, Roles.CIVILIAN, Roles.CIVILIAN, Roles.UNDERCOVER]),
      'p3',
    );

    expect(state.phase).toBe(Phases.ELIMINATION);
    expect(state.winner).toBe(Teams.CIVILIANS);
    expect(play(state, { type: ActionTypes.NEXT_ROUND }).phase).toBe(Phases.FINISHED);
  });

  test('infiltrators win when only one civilian is left', () => {
    const state = oust(createVoteGame([Roles.CIVILIAN, Roles.CIVILIAN, Roles.UNDERCOVER]), 'p0');

    expect(state.phase).toBe(Phases.ELIMINATION);
    expect(state.winner).toBe(Teams.INFILTRATORS);
    expect(play(state, { type: ActionTypes.NEXT_ROUND }).phase).toBe(Phases.FINISHED);
  });

  test('undercover and Mr. White win together when one civilian remains', () => {
    expect(
      WinRules.getWinner({
        players: [
          player('a', Roles.CIVILIAN),
          player('b', Roles.UNDERCOVER),
          player('c', Roles.MR_WHITE),
          player('d', Roles.CIVILIAN, false),
        ],
      }),
    ).toBe(Teams.INFILTRATORS);
  });

  test('play goes on while two civilians face one infiltrator', () => {
    expect(
      WinRules.getWinner({
        players: [
          player('a', Roles.CIVILIAN),
          player('b', Roles.CIVILIAN),
          player('c', Roles.UNDERCOVER),
        ],
      }),
    ).toBeNull();
  });
});

describe('scores', () => {
  test('give 3 points to every civilian, ousted or not, when civilians win', () => {
    let state = oust(
      createVoteGame([
        Roles.CIVILIAN,
        Roles.CIVILIAN,
        Roles.CIVILIAN,
        Roles.CIVILIAN,
        Roles.UNDERCOVER,
      ]),
      'p0',
    );
    state = play(state, { type: ActionTypes.NEXT_ROUND });
    state = oust(play(state, { type: ActionTypes.START_VOTE }), 'p4');

    expect(state.winner).toBe(Teams.CIVILIANS);
    expect(ScoreRules.getScores({ state })).toEqual({ p0: 3, p1: 3, p2: 3, p3: 3, p4: 0 });
  });

  test('give undercover 9 and Mr. White 7 when infiltrators win', () => {
    const state = oust(
      createVoteGame([Roles.CIVILIAN, Roles.CIVILIAN, Roles.UNDERCOVER, Roles.MR_WHITE]),
      'p0',
    );

    expect(state.winner).toBe(Teams.INFILTRATORS);
    expect(ScoreRules.getScores({ state })).toEqual({ p0: 0, p1: 0, p2: 9, p3: 7 });
  });

  test('give only Mr. White points on a right guess', () => {
    const ousted = oust(
      createVoteGame([
        Roles.CIVILIAN,
        Roles.CIVILIAN,
        Roles.CIVILIAN,
        Roles.CIVILIAN,
        Roles.MR_WHITE,
        Roles.UNDERCOVER,
      ]),
      'p4',
    );
    const state = play(ousted, { type: ActionTypes.SUBMIT_GUESS, guess: 'Coffee' });

    expect(ScoreRules.getScores({ state })).toEqual({ p0: 0, p1: 0, p2: 0, p3: 0, p4: 7, p5: 0 });
  });

  test('are all zero before the game is decided', () => {
    const state = createVoteGame([Roles.CIVILIAN, Roles.CIVILIAN, Roles.UNDERCOVER]);

    expect(ScoreRules.getScores({ state })).toEqual({ p0: 0, p1: 0, p2: 0 });
  });
});
