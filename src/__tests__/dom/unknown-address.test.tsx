import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';

beforeEach(resetApp);

describe('an unknown address', () => {
  test('goes to the home page, and Back does not return to it', async () => {
    window.history.replaceState(null, '', '/');
    const entries = window.history.length;

    openApp({ path: '/nope' });

    await screen.findByRole('link', { name: 'New game' });
    expect(window.location.pathname).toBe('/');
    expect(window.history.length).toBe(entries);
  });
});
