import { ActionTypes, Phases, Roles, Teams } from '@/constants';
import { GuessRules } from '@/game';
import { describe, expect, test } from 'bun:test';
import { createVoteGame, oust, play } from '../helpers/game';

const mrWhiteOusted = () => {
  return oust(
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
};

const guess = (text: string) => {
  return { type: ActionTypes.SUBMIT_GUESS, guess: text } as const;
};

describe('Mr. White guess', () => {
  test('comes before anything else when Mr. White is ousted', () => {
    const state = mrWhiteOusted();

    expect(state.phase).toBe(Phases.GUESS);
    expect(state.pendingGuesser).toBe('p4');
    expect(state.winner).toBeNull();
  });

  test('wins at once when right, ignoring case and extra spaces', () => {
    const state = play(mrWhiteOusted(), guess('  cOFFee '));

    expect(state.phase).toBe(Phases.FINISHED);
    expect(state.winner).toBe(Teams.MR_WHITE);
    expect(state.history.at(-1)?.guess).toBe('  cOFFee ');
  });

  test('is accent-sensitive', () => {
    expect(GuessRules.isCorrect({ guess: 'Mất', word: 'Mắt' })).toBe(false);
    expect(GuessRules.isCorrect({ guess: '  mắt ', word: 'Mắt' })).toBe(true);
  });

  test('treats composed and decomposed Vietnamese alike', () => {
    expect(GuessRules.isCorrect({ guess: 'Mắt'.normalize('NFD'), word: 'Mắt' })).toBe(true);
  });

  test('lets the game continue when wrong', () => {
    const state = play(mrWhiteOusted(), guess('Tea'));

    expect(state.phase).toBe(Phases.ELIMINATION);
    expect(state.winner).toBeNull();
    expect(state.players[4].alive).toBe(false);
  });

  test('when wrong still ends a game that a win condition completes', () => {
    const ousted = oust(createVoteGame([Roles.CIVILIAN, Roles.CIVILIAN, Roles.MR_WHITE]), 'p2');
    const state = play(ousted, guess('nope'));

    expect(state.phase).toBe(Phases.ELIMINATION);
    expect(state.winner).toBe(Teams.CIVILIANS);
    expect(play(state, { type: ActionTypes.NEXT_ROUND }).phase).toBe(Phases.FINISHED);
  });
});

describe('Mr. White blank guess', () => {
  test.each(['', '  \t '])('"%s" is not a guess: he keeps his only one', (text) => {
    const state = mrWhiteOusted();

    expect(play(state, guess(text))).toBe(state);
  });
});
