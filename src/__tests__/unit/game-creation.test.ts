import { ApplicationError } from '@/common';
import { Phases, Roles, type TRole } from '@/constants';
import { GameCreator, Shuffle } from '@/game';
import { describe, expect, test } from 'bun:test';
import { createSeededRng, PAIR } from '../helpers/game';

describe('dealing a game', () => {
  test('assigns roles and words according to the config', () => {
    const state = GameCreator.create({
      playerCount: 8,
      roleConfig: { undercover: 2, mrWhite: 1 },
      wordPair: PAIR,
      rng: createSeededRng({ seed: 1 }),
    });

    const by = (role: TRole) => {
      return state.players.filter((player) => {
        return player.role === role;
      });
    };

    const wordsOf = (role: TRole) => {
      return new Set(
        by(role).map((player) => {
          return player.word;
        }),
      );
    };

    expect(by(Roles.CIVILIAN)).toHaveLength(5);
    expect(by(Roles.UNDERCOVER)).toHaveLength(2);
    expect(by(Roles.MR_WHITE)).toHaveLength(1);
    expect(by(Roles.MR_WHITE)[0].word).toBeNull();
    expect(wordsOf(Roles.CIVILIAN).size).toBe(1);
    expect(wordsOf(Roles.UNDERCOVER).size).toBe(1);
    expect(by(Roles.CIVILIAN)[0].word).not.toBe(by(Roles.UNDERCOVER)[0].word);
    expect(state.phase).toBe(Phases.REVEAL);
    expect(
      state.players.every((player) => {
        return !player.revealed && player.alive;
      }),
    ).toBe(true);
  });

  test('can give either word of the pair to the civilians', () => {
    const civilianWords = [0, 0.9].map((value) => {
      return GameCreator.create({
        playerCount: 3,
        roleConfig: { undercover: 1, mrWhite: 0 },
        wordPair: PAIR,
        rng: () => {
          return value;
        },
      }).civilianWord;
    });

    expect(new Set(civilianWords)).toEqual(new Set(['Coffee', 'Tea']));
  });

  test.each([
    [2, 1, 0],
    [21, 1, 0],
    [3, 2, 0],
    [5, 0, 0],
  ])(
    'refuses %i players with %i undercover and %i Mr. White',
    (playerCount, undercover, mrWhite) => {
      expect(() => {
        return GameCreator.create({
          playerCount,
          roleConfig: { undercover, mrWhite },
          wordPair: PAIR,
          rng: createSeededRng({ seed: 1 }),
        });
      }).toThrow(ApplicationError);
    },
  );
});

describe('shuffle', () => {
  test('returns the same items in another order and leaves the input alone', () => {
    const items = [1, 2, 3, 4, 5];
    const shuffled = Shuffle.run({ items, rng: createSeededRng({ seed: 2 }) });

    expect(items).toEqual([1, 2, 3, 4, 5]);
    expect(shuffled).not.toEqual(items);
    expect([...shuffled].sort()).toEqual(items);
  });
});
