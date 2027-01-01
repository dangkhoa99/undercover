import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { pressOk, voteOut } from '../helpers/play';
import { seedGame, seedGroup } from '../helpers/seed';

beforeEach(resetApp);

describe('leaving the result', () => {
  test('Home goes to the home page, with no game to continue', async () => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'], names: ['Ann'], stage: 'vote' });
    const { user } = openApp({ path: '/play' });
    await voteOut({ user, name: 'Player 3' });
    await pressOk(user);
    const splash = await screen.findByRole('button', { name: /Tap to continue/ });
    await user.click(splash);

    await user.click(screen.getByRole('button', { name: 'Home' }));

    await screen.findByRole('link', { name: 'New game' });
    expect(window.location.pathname).toBe('/');
    expect(screen.queryByRole('link', { name: 'Continue game' })).toBeNull();
  });
});

describe('saving a group', () => {
  test('an untouched default name stays the default, in every language', async () => {
    seedGroup({ name: null, members: ['Ann'] });
    const { user } = openApp({ path: '/groups' });
    const edit = await screen.findByRole('button', { name: 'Edit group' });
    await user.click(edit);
    const violet = await screen.findByRole('button', { name: 'Violet' });
    await user.click(violet);
    await user.click(screen.getByRole('button', { name: 'Save changes' }));
    await screen.findByRole('heading', { name: 'New Group 1' });

    await user.click(screen.getByRole('button', { name: 'Back' }));
    window.history.replaceState(null, '', '/settings');
    window.dispatchEvent(new PopStateEvent('popstate'));
    const language = await screen.findByRole('combobox', { name: 'Language' });
    await user.click(language);
    const vietnamese = await screen.findByRole('option', { name: 'Tiếng Việt' });
    await user.click(vietnamese);
    window.history.replaceState(null, '', '/groups');
    window.dispatchEvent(new PopStateEvent('popstate'));

    await screen.findByRole('heading', { name: 'Nhóm Mới 1' });
  });
});
