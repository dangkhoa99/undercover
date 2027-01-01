import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';

beforeEach(resetApp);

describe('home screen', () => {
  test('without a saved game it offers a new game and the rules, not to resume', async () => {
    openApp({ path: '/' });

    await screen.findByRole('heading', { name: 'Undercover' });

    expect(screen.getByRole('link', { name: 'New game' })).toBeDefined();
    expect(screen.getByRole('link', { name: 'How to play' })).toBeDefined();
    expect(screen.queryByRole('link', { name: 'Continue game' })).toBeNull();
  });
});
