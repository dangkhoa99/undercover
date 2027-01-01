import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { seedGame } from '../helpers/seed';

beforeEach(resetApp);

describe('navigation', () => {
  test('the rules explain roles, winning and points', async () => {
    const { user } = openApp({ path: '/' });
    const howToPlayLink = await screen.findByRole('link', { name: 'How to play' });
    await user.click(howToPlayLink);

    await screen.findByRole('heading', { name: 'Roles' });

    for (const name of ['A round', 'Winning', 'Points', 'Tips']) {
      expect(screen.getByRole('heading', { name })).toBeDefined();
    }

    expect(screen.getByText('Civilian', { selector: 'strong' })).toBeDefined();
    expect(screen.getByText('Mr. White', { selector: 'strong' })).toBeDefined();
    expect(screen.getByText(/^Civilian 3, Mr\. White 7, Undercover 9\./)).toBeDefined();
  });

  test('/play without a game goes to setup', async () => {
    openApp({ path: '/play' });

    await screen.findByRole('heading', { name: 'Players: 8' });
    expect(window.location.pathname).toBe('/setup');
  });

  test('a running game can be continued from home', async () => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'] });
    const { user } = openApp({ path: '/' });

    const continueGameLink = await screen.findByRole('link', { name: 'Continue game' });
    await user.click(continueGameLink);

    await screen.findByRole('button', { name: 'Card 1' });
  });
});
