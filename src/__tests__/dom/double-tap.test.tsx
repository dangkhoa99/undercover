import { InputGuard } from '@/helpers/input-guard';
import { fireEvent, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { holdClock } from '../helpers/clock';
import { pressOk, voteOut } from '../helpers/play';
import { countGameChanges, seedGame, seedGroup } from '../helpers/seed';

beforeEach(resetApp);

const ROLES = ['civilian', 'civilian', 'civilian', 'undercover'] as const;

const NAMES = ['Ann', 'Ben', 'Cat', 'Dan'];

const dialog = () => {
  return screen.getByRole('dialog');
};

const inDialog = (name: string) => {
  return within(dialog()).getByRole('button', { name });
};

const button = (name: string) => {
  return screen.getByRole('button', { name });
};

/** Everything is on screen and old enough to be tapped. */
const start = (opts: { stage?: 'pick' | 'describe' | 'vote'; roles?: 'mrWhite' } = {}) => {
  const roles = opts.roles ? ['mrWhite' as const, ...ROLES.slice(1)] : [...ROLES];
  seedGame({ roles, names: NAMES, stage: opts.stage });
  const clock = holdClock();
  const app = openApp({ path: '/play' });
  clock.pass(InputGuard.SETTLE_TIME);

  return { ...app, clock };
};

/** Takes the first card up to the word, waiting after each change as a reading player does. */
const showWord = async (opts: ReturnType<typeof start>) => {
  const card = await screen.findByRole('button', { name: 'Card 1' });
  await opts.user.click(card);
  opts.clock.pass(InputGuard.SETTLE_TIME);
  await opts.user.type(within(dialog()).getByRole('textbox'), 'Ann');
  await opts.user.click(inDialog('Get your secret word'));
};

const voteOutSlowly = async (opts: {
  user: ReturnType<typeof start>['user'];
  clock: ReturnType<typeof holdClock>;
  name: string;
}) => {
  await opts.user.click(button(`Vote out ${opts.name}`));
  opts.clock.pass(InputGuard.SETTLE_TIME);
  await opts.user.click(inDialog('Eliminate'));
  opts.clock.pass(InputGuard.SETTLE_TIME);
};

describe('a tap right after a change does nothing', () => {
  test('the word stays open and the card is not taken', async () => {
    const app = start();
    await showWord(app);
    const game = countGameChanges();

    app.clock.pass(InputGuard.SETTLE_TIME - 1);
    await app.user.click(inDialog('OK'));
    await app.user.click(document.body);
    await app.user.keyboard('{Escape}');

    expect(within(dialog()).getByText('Your secret word is')).toBeDefined();
    expect(game.changes).toBe(0);

    app.clock.pass(1);
    await pressOk(app.user);

    expect(game.changes).toBe(1);
  });

  test('typing in the field that just got focus is not blocked', async () => {
    const { user } = start();
    const card = await screen.findByRole('button', { name: 'Card 1' });
    await user.click(card);

    await user.keyboard('Ann Lee');

    expect(within(dialog()).getByRole<HTMLInputElement>('textbox').value).toBe('Ann Lee');
  });

  test('a new vote or description is not bounced back', async () => {
    const { user, clock } = start({ stage: 'describe' });
    const goToVote = await screen.findByRole('button', { name: 'Go to Vote' });
    await user.click(goToVote);

    await user.click(button('Describe again'));

    expect(screen.getByRole('heading', { name: 'Elimination Time' })).toBeDefined();

    clock.pass(InputGuard.SETTLE_TIME);
    await user.click(button('Describe again'));
    await user.click(button('Go to Vote'));

    expect(screen.getByRole('heading', { name: 'Description Time' })).toBeDefined();
  });

  test('the elimination after a guess stays up', async () => {
    const { user, clock } = start({ stage: 'vote', roles: 'mrWhite' });
    const voteAnn = await screen.findByRole('button', { name: 'Vote out Ann' });
    await user.click(voteAnn);
    clock.pass(InputGuard.SETTLE_TIME);
    await user.click(inDialog('Eliminate'));
    clock.pass(InputGuard.SETTLE_TIME);
    await user.type(within(dialog()).getByRole('textbox'), 'Coffee');
    await user.click(inDialog('OK'));
    const game = countGameChanges();

    await user.click(inDialog('OK'));

    expect(game.changes).toBe(0);
    expect(within(dialog()).getByText('Mr. White has been eliminated!')).toBeDefined();
  });

  test('the win splash is not skipped, nor the result board tapped through it', async () => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'], names: NAMES, stage: 'vote' });
    const clock = holdClock();
    const { user } = openApp({ path: '/play' });
    clock.pass(InputGuard.SETTLE_TIME);
    await screen.findByRole('button', { name: 'Vote out Cat' });
    await voteOutSlowly({ user, clock, name: 'Cat' });
    await pressOk(user);

    await user.click(within(dialog()).getByRole('button'));

    expect(screen.getByRole('dialog', { name: 'The Civilians win!' })).toBeDefined();

    clock.pass(InputGuard.SETTLE_TIME);
    await user.click(within(dialog()).getByRole('button'));
    await user.click(button('Home'));

    expect(window.location.pathname).toBe('/play');
  });

  test('a second Discard goes back once, and hits nothing on the groups screen', async () => {
    seedGroup({ name: 'Friends', members: ['Ann'] });
    const clock = holdClock();
    const { user } = openApp({ path: '/groups' });
    clock.pass(InputGuard.SETTLE_TIME);
    const edit = await screen.findByRole('button', { name: 'Edit group' });
    await user.click(edit);
    clock.pass(InputGuard.SETTLE_TIME);
    const name = await screen.findByRole('textbox', { name: 'Group name' });
    await user.type(name, 'x');
    await user.click(button('Back'));
    clock.pass(InputGuard.SETTLE_TIME);
    await user.click(inDialog('Discard'));
    const again = await screen.findByRole('button', { name: 'Edit group' });

    await user.click(again);

    expect(window.location.pathname).toBe('/groups');
  });

  test('Leave and Start open nothing on the next screen', async () => {
    const { user, clock } = start();
    const back = await screen.findByRole('button', { name: 'Back' });
    await user.click(back);
    clock.pass(InputGuard.SETTLE_TIME);
    await user.click(inDialog('End game'));
    const startButton = await screen.findByRole('button', { name: 'Start' });
    await user.click(startButton);

    expect(window.location.pathname).toBe('/setup');

    clock.pass(InputGuard.SETTLE_TIME);
    await user.click(startButton);
    const change = await screen.findByRole('button', { name: 'Change word' });
    await user.click(change);

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  test('a held Enter acts once, however long it is held', async () => {
    const { user, clock } = start({ stage: 'describe' });
    const goToVote = await screen.findByRole('button', { name: 'Go to Vote' });
    await user.click(goToVote);
    clock.pass(InputGuard.SETTLE_TIME);

    const isAllowed = fireEvent.keyDown(button('Describe again'), { key: 'Enter', repeat: true });

    expect(isAllowed).toBe(false);
  });
});

describe('Mr. White guess', () => {
  test.each(['', '   '])('a blank guess "%s" cannot be sent', async (guess) => {
    seedGame({ roles: ['mrWhite', 'civilian', 'civilian'], names: NAMES, stage: 'vote' });
    const { user } = openApp({ path: '/play' });
    await screen.findByRole('button', { name: 'Vote out Ann' });
    await voteOut({ user, name: 'Ann' });
    const game = countGameChanges();

    await user.type(within(dialog()).getByRole('textbox'), `${guess}{Enter}`);

    expect(inDialog('OK').hasAttribute('disabled')).toBe(true);
    expect(game.changes).toBe(0);

    await user.type(within(dialog()).getByRole('textbox'), 'a');

    expect(inDialog('OK').hasAttribute('disabled')).toBe(false);
  });
});
