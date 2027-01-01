import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openAppOnSaved, resetApp } from '../helpers/app';

beforeEach(async () => {
  await resetApp();
  localStorage.setItem(
    'undercover:settings',
    JSON.stringify({ state: { describeSeconds: 0, sound: true, theme: 'light' }, version: 0 }),
  );
});

/** A game left in the middle of a vote by the release before this one, with made-up players. */
const VERSION_ONE = JSON.stringify({
  version: 1,
  state: {
    playerCount: 3,
    roleConfig: null,
    usedWords: [],
    game: {
      players: [
        {
          id: 'p0',
          name: 'Ann',
          role: '100_UNDERCOVER',
          word: 'Tea',
          alive: true,
          revealed: true,
        },
      ],
      civilianWord: 'Coffee',
      undercoverWord: 'Tea',
      phase: 'vote',
      round: 1,
      speakingOrder: ['p0'],
      pendingGuesser: null,
      history: [],
      winner: null,
    },
    groups: [
      {
        id: 'g1',
        number: 1,
        name: 'Friends',
        color: 'coral',
        members: ['Ann'],
        scores: {},
        usedWords: [],
        lastPlayed: null,
      },
    ],
    groupId: 'g1',
    pickQueue: [],
    wordRepeated: false,
    pendingWord: null,
    customWords: { en: [], vi: [] },
  },
});

const expectCleanHome = async () => {
  await screen.findByRole('link', { name: 'New game' });
  expect(screen.queryByRole('link', { name: 'Continue game' })).toBeNull();
  expect(document.documentElement.classList.contains('dark')).toBe(false);
};

describe('a first load over saved data', () => {
  test.each([
    { what: 'data of the version before', game: VERSION_ONE },
    { what: 'broken JSON', game: '{"state":' },
    { what: 'a database that cannot be read', game: new Error('blocked') },
  ])('opens on the home page with $what, keeping the theme', async ({ game }) => {
    const { user } = await openAppOnSaved({ game });

    await expectCleanHome();

    await user.click(screen.getByRole('link', { name: 'New game' }));
    await screen.findByRole('heading', { name: 'Players: 8' });
    await user.click(screen.getByRole('button', { name: 'Groups' }));
    await screen.findByText('No groups yet. Finish a game or tap + to create one.');
  });

  test('keeps the language chosen before', async () => {
    localStorage.setItem('undercover:lang', 'vi');

    await openAppOnSaved({ game: VERSION_ONE });

    await screen.findByRole('link', { name: 'Ván mới' });
  });
});
