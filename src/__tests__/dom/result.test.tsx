import { cleanup, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { pressOk, voteOut } from '../helpers/play';
import { SEED_WORDS, seedGame, type TSeedRole } from '../helpers/seed';

beforeEach(resetApp);

const NAMES = ['Ann', 'Ben', 'Cat', 'Dan'];

const vote = (roles: TSeedRole[]) => {
  seedGame({ roles, names: NAMES.slice(0, roles.length), stage: 'vote' });

  return openApp({ path: '/play' });
};

const rowOf = (name: string) => {
  return screen.getByText(name, { selector: 'li p' }).closest('li')?.textContent;
};

const order = () => {
  return screen.getAllByRole('listitem').map((row) => {
    return NAMES.find((name) => {
      return row.textContent?.includes(name);
    });
  });
};

const dismissSplash = async (user: ReturnType<typeof openApp>['user']) => {
  const button = await screen.findByRole('button', { name: /Tap to continue/ });
  await user.click(button);
};

const civiliansWin = async () => {
  const opened = vote(['civilian', 'civilian', 'undercover']);
  await voteOut({ user: opened.user, name: 'Cat' });
  await pressOk(opened.user);
  await screen.findByRole('dialog', { name: 'The Civilians win!' });
  await dismissSplash(opened.user);

  return opened;
};

describe('result', () => {
  test('civilians win: both words, 3 points per civilian, winners first', async () => {
    await civiliansWin();

    expect(screen.getByRole('heading', { name: 'The Civilians win!' })).toBeDefined();
    expect(screen.getByText('Civilian word').parentElement?.textContent).toContain(
      SEED_WORDS.civilian,
    );
    expect(screen.getByText('Undercover word').parentElement?.textContent).toContain(
      SEED_WORDS.undercover,
    );
    expect(rowOf('Ann')).toBe('AAnnCivilian3+3');
    expect(rowOf('Cat')).toBe('CatUndercover · out in round 10pts');
    expect(order()).toEqual(['Ann', 'Ben', 'Cat']);
  });

  test('infiltrators win when one civilian is left: 9 for Undercover, 7 for Mr. White', async () => {
    const { user } = vote(['civilian', 'civilian', 'undercover', 'mrWhite']);

    await voteOut({ user, name: 'Ann' });
    await pressOk(user);
    await screen.findByRole('dialog', { name: 'The Infiltrators win!' });
    await dismissSplash(user);

    expect(rowOf('Cat')).toContain('9+9');
    expect(rowOf('Dan')).toContain('7+7');
    expect(rowOf('Ben')).toContain('0pts');
    expect(order()).toEqual(['Cat', 'Dan', 'Ann', 'Ben']);
  });

  test('a right guess scores only Mr. White', async () => {
    const { user } = vote(['civilian', 'civilian', 'undercover', 'mrWhite']);
    await voteOut({ user, name: 'Dan' });
    const guess = await screen.findByRole('dialog', { name: 'Mr. White has been found!' });
    await user.type(within(guess).getByRole('textbox'), SEED_WORDS.civilian);
    await pressOk(user);
    await screen.findByRole('dialog', { name: 'Mr. White wins!' });
    await dismissSplash(user);

    expect(rowOf('Dan')).toContain('7+7');
    expect(rowOf('Cat')).toContain('0pts');
    expect(rowOf('Ann')).toContain('0pts');
  });

  test('the first game becomes a group, and play again calls its members by name', async () => {
    const { user } = await civiliansWin();

    await user.click(screen.getByRole('button', { name: 'Play again' }));

    const call = await screen.findByRole('dialog');
    expect(['Ann', 'Ben', 'Cat']).toContain(within(call).getByRole('heading').textContent ?? '');
    await pressOk(user);
    await screen.findByRole('button', { name: 'Card 3' });
    expect(screen.queryByText(SEED_WORDS.civilian)).toBeNull();
  });

  test('home leaves no game to continue', async () => {
    const { user } = await civiliansWin();
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Home' }));
    // Only what the player is owed: the finished game is gone, wherever the button lands.
    cleanup();
    openApp({ path: '/' });

    await screen.findByRole('link', { name: 'New game' });
    expect(screen.queryByRole('link', { name: 'Continue game' })).toBeNull();
  });

  test('a second win adds to the totals of the group', async () => {
    const first = await civiliansWin();
    await first.user.click(screen.getByRole('button', { name: 'Home' }));
    cleanup();

    seedGame({
      roles: ['civilian', 'civilian', 'undercover'],
      names: ['Ann', 'Ben', 'Cat'],
      stage: 'vote',
    });
    const { user } = openApp({ path: '/play' });
    await voteOut({ user, name: 'Cat' });
    await pressOk(user);
    await dismissSplash(user);

    expect(rowOf('Ann')).toBe('AAnnCivilian6+3');
  });
});
