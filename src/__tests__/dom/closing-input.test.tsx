import { screen, within } from '@testing-library/react';
import { type UserEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { holdClosingDialogs, watchErrors } from '../helpers/closing';
import { revealCard } from '../helpers/play';
import { countGameChanges, seedGame, seedGroup } from '../helpers/seed';

beforeEach(resetApp);

const WAYS = [{ way: 'tap' }, { way: 'Enter' }] as const;

/** Presses the same button twice, the second time while its dialog is already closing. */
const twice = async (opts: { user: UserEvent; button: HTMLElement; way: 'tap' | 'Enter' }) => {
  const { user, button, way } = opts;

  if (way === 'tap') {
    await user.dblClick(button);

    return;
  }

  button.focus();
  await user.keyboard('{Enter}');
  button.focus();
  await user.keyboard('{Enter}');
};

const inDialog = (name: string) => {
  return within(screen.getByRole('dialog')).getByRole('button', { name });
};

describe('a closing dialog takes no input', () => {
  test.each(WAYS)('the word is accepted once: $way twice on OK', async ({ way }) => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'] });
    holdClosingDialogs();
    const errors = watchErrors();
    const { user } = openApp({ path: '/play' });
    await revealCard({ user, card: 1, name: 'Ann' });
    const game = countGameChanges();

    await twice({ user, way, button: inDialog('OK') });

    expect(game.changes).toBe(1);
    expect(errors).toEqual([]);
  });

  test.each(WAYS)('one player is voted out: $way twice on Eliminate', async ({ way }) => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'], names: ['Ann'], stage: 'vote' });
    holdClosingDialogs();
    const errors = watchErrors();
    const { user } = openApp({ path: '/play' });
    const voteAnn = await screen.findByRole('button', { name: 'Vote out Ann' });
    await user.click(voteAnn);
    const eliminate = inDialog('Eliminate');
    const game = countGameChanges();

    await twice({ user, way, button: eliminate });

    expect(game.changes).toBe(1);
    expect(errors).toEqual([]);
  });

  test.each(WAYS)('one new deal: $way twice on New word', async ({ way }) => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'] });
    holdClosingDialogs();
    const errors = watchErrors();
    const { user } = openApp({ path: '/play' });
    const change = await screen.findByRole('button', { name: 'Change word' });
    await user.click(change);
    const confirm = inDialog('New word');
    const game = countGameChanges();

    await twice({ user, way, button: confirm });

    expect(game.changes).toBe(1);
    expect(errors).toEqual([]);
  });

  test.each(WAYS)('one member is added: $way twice on Add player', async ({ way }) => {
    seedGroup({ name: 'Friends', members: ['Ann'] });
    holdClosingDialogs();
    const errors = watchErrors();
    const { user } = openApp({ path: '/groups' });
    const edit = await screen.findByRole('button', { name: 'Edit group' });
    await user.click(edit);
    const add = await screen.findByRole('button', { name: 'Add player' });
    await user.click(add);
    await user.type(screen.getByRole('textbox', { name: /Enter your name/ }), 'Ben');

    await twice({ user, way, button: inDialog('Add player') });

    expect(screen.getAllByRole('button', { name: 'Remove Ben', hidden: true })).toHaveLength(1);
    expect(errors).toEqual([]);
  });

  test('Enter twice in the name field of a new member adds once', async () => {
    seedGroup({ name: 'Friends', members: ['Ann'] });
    holdClosingDialogs();
    const errors = watchErrors();
    const { user } = openApp({ path: '/groups' });
    const edit = await screen.findByRole('button', { name: 'Edit group' });
    await user.click(edit);
    const add = await screen.findByRole('button', { name: 'Add player' });
    await user.click(add);

    await user.type(screen.getByRole('textbox', { name: /Enter your name/ }), 'Ben{Enter}{Enter}');

    expect(screen.getAllByRole('button', { name: 'Remove Ben', hidden: true })).toHaveLength(1);
    expect(errors).toEqual([]);
  });
});
