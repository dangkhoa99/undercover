import { fireEvent, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'bun:test';
import { openApp, resetApp } from '../helpers/app';
import { seedSetup } from '../helpers/seed';

beforeEach(resetApp);

const civilians = () => {
  return screen.getByText('Civilians').parentElement?.textContent;
};

const button = (name: string) => {
  return screen.getByRole<HTMLButtonElement>('button', { name });
};

const playersSlider = () => {
  // The thumb stays invisible until it is measured, and happy-dom has no layout.
  return within(screen.getByRole('group', { name: 'Number of players' })).getByRole('slider', {
    hidden: true,
  });
};

describe('setup', () => {
  test('starts with 8 players and the suggested roles', async () => {
    openApp({ path: '/setup' });

    await screen.findByRole('heading', { name: 'Players: 8' });
    expect(civilians()).toBe('Civilians5');
    expect(button('+ Undercover').parentElement?.textContent).toBe('2');
    expect(button('+ Mr. White').parentElement?.textContent).toBe('1');
    expect(screen.queryByRole('button', { name: 'Reset to suggested' })).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  test('the slider changes the player count and brings the suggested roles of that count', async () => {
    const { user } = openApp({ path: '/setup' });
    await screen.findByRole('heading', { name: 'Players: 8' });
    await user.click(button('+ Undercover'));

    fireEvent.keyDown(playersSlider(), { key: 'End' });

    await screen.findByRole('heading', { name: 'Players: 20' });
    expect(civilians()).toBe('Civilians14');
    expect(screen.queryByRole('button', { name: 'Reset to suggested' })).toBeNull();

    fireEvent.keyDown(playersSlider(), { key: 'Home' });

    await screen.findByRole('heading', { name: 'Players: 3' });
    expect(civilians()).toBe('Civilians2');
  });

  test('a stepper stops at the limit of one role and at the limit of all infiltrators', async () => {
    const { user } = openApp({ path: '/setup' });
    await screen.findByRole('heading', { name: 'Players: 8' });

    // 8 players: at most 4 infiltrators, at most 3 of one role.
    await user.click(button('+ Undercover'));

    expect(civilians()).toBe('Civilians4');
    expect(button('+ Undercover').disabled).toBe(true);
    expect(button('+ Mr. White').disabled).toBe(true);

    await user.click(button('− Mr. White'));

    expect(button('+ Undercover').disabled).toBe(true);
    expect(button('+ Mr. White').disabled).toBe(false);
    expect(button('− Mr. White').disabled).toBe(true);
  });

  test('reset to suggested undoes the steppers', async () => {
    const { user } = openApp({ path: '/setup' });
    await screen.findByRole('heading', { name: 'Players: 8' });
    await user.click(button('− Undercover'));
    expect(civilians()).toBe('Civilians6');

    await user.click(button('Reset to suggested'));

    expect(civilians()).toBe('Civilians5');
    expect(screen.queryByRole('button', { name: 'Reset to suggested' })).toBeNull();
  });

  test('without any infiltrator it says so and cannot start', async () => {
    const { user } = openApp({ path: '/setup' });
    await screen.findByRole('heading', { name: 'Players: 8' });

    await user.click(button('− Undercover'));
    await user.click(button('− Undercover'));
    await user.click(button('− Mr. White'));

    expect(screen.getByRole('alert').textContent).toBe('Add at least one Undercover or Mr. White.');
    expect(button('Start').disabled).toBe(true);
  });

  test.each([
    {
      setup: { players: 2, undercover: 1, mrWhite: 0 },
      message: 'You need 3 to 20 players.',
    },
    {
      setup: { players: 4, undercover: -1, mrWhite: 1 },
      message: 'Role counts must be whole numbers.',
    },
    {
      setup: { players: 4, undercover: 2, mrWhite: 1 },
      message: 'Too many infiltrators: civilians must not be outnumbered.',
    },
    {
      setup: { players: 4, undercover: 2, mrWhite: 0 },
      message: 'Too many of one role for this number of players.',
    },
  ])('explains an unplayable setup: $message', async ({ setup, message }) => {
    seedSetup(setup);
    openApp({ path: '/setup' });

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toBe(message);
    expect(button('Start').disabled).toBe(true);
  });

  test('start deals one face-down card per player', async () => {
    const { user } = openApp({ path: '/setup' });
    await screen.findByRole('heading', { name: 'Players: 8' });

    await user.click(button('Start'));

    await screen.findByRole('heading', { name: 'Player 1' });
    expect(screen.getAllByRole('button', { name: /^Card \d+$/ })).toHaveLength(8);
    expect(screen.getByText('Undercover: 2')).toBeDefined();
    expect(screen.getByText('Mr. White: 1')).toBeDefined();
    expect(window.location.pathname).toBe('/play');
  });
});
