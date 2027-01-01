import { ActionTypes, Phases, Roles, type TActionType, type TPhase, type TRole } from '@/constants';
import { type IGameState, type TGameAction } from '@/game';
import { describe, expect, test } from 'bun:test';
import { createDealtGame, createDescribeGame, createVoteGame, oust, play } from '../helpers/game';

const ROLES: TRole[] = [
  Roles.CIVILIAN,
  Roles.CIVILIAN,
  Roles.CIVILIAN,
  Roles.CIVILIAN,
  Roles.MR_WHITE,
  Roles.UNDERCOVER,
];

const STATES: Record<TPhase, IGameState> = {
  [Phases.REVEAL]: createDealtGame(ROLES),
  [Phases.DESCRIBE]: createDescribeGame(ROLES),
  [Phases.VOTE]: createVoteGame(ROLES),
  [Phases.GUESS]: oust(createVoteGame(ROLES), 'p4'),
  [Phases.ELIMINATION]: oust(createVoteGame(ROLES), 'p0'),
  [Phases.FINISHED]: play(oust(createVoteGame(ROLES), 'p4'), {
    type: ActionTypes.SUBMIT_GUESS,
    guess: 'Coffee',
  }),
};

const ACTIONS: Record<TActionType, TGameAction> = {
  [ActionTypes.CONFIRM_CARD]: { type: ActionTypes.CONFIRM_CARD, playerId: 'p0', name: 'Anna' },
  [ActionTypes.START_VOTE]: { type: ActionTypes.START_VOTE },
  [ActionTypes.DESCRIBE_AGAIN]: { type: ActionTypes.DESCRIBE_AGAIN },
  [ActionTypes.ELIMINATE]: { type: ActionTypes.ELIMINATE, playerId: 'p1' },
  [ActionTypes.SUBMIT_GUESS]: { type: ActionTypes.SUBMIT_GUESS, guess: 'Coffee' },
  [ActionTypes.NEXT_ROUND]: { type: ActionTypes.NEXT_ROUND },
};

const ALLOWED: Record<TPhase, readonly TActionType[]> = {
  [Phases.REVEAL]: [ActionTypes.CONFIRM_CARD],
  [Phases.DESCRIBE]: [ActionTypes.START_VOTE],
  [Phases.VOTE]: [ActionTypes.DESCRIBE_AGAIN, ActionTypes.ELIMINATE],
  [Phases.GUESS]: [ActionTypes.SUBMIT_GUESS],
  [Phases.ELIMINATION]: [ActionTypes.NEXT_ROUND],
  [Phases.FINISHED]: [],
};

const WRONG = Phases.values().flatMap((phase) => {
  return ActionTypes.values()
    .filter((type) => {
      return !ALLOWED[phase].includes(type);
    })
    .map((type): [TPhase, TActionType] => {
      return [phase, type];
    });
});

describe('wrong actions', () => {
  test.each(WRONG)('in phase %s, %s is refused and changes nothing', (phase, type) => {
    const state = STATES[phase];
    const before = structuredClone(state);

    expect(state.phase).toBe(phase);
    expect(() => {
      return play(state, ACTIONS[type]);
    }).toThrow('[GameEngine]');
    expect(state).toEqual(before);
  });
});
