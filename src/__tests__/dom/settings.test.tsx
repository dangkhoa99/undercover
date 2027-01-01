import { screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, spyOn, test } from 'bun:test';
import { openApp, reloadApp, resetApp } from '../helpers/app';
import { fakeAudio } from '../helpers/audio';
import { pressOk, revealCard } from '../helpers/play';
import { readStorage, seedGame, seedGroup } from '../helpers/seed';

const audio = fakeAudio();

beforeEach(async () => {
  await resetApp();
  audio.notes = 0;
});

type TUser = ReturnType<typeof openApp>['user'];

const choose = async (opts: { user: TUser; setting: string; option: string }) => {
  await opts.user.click(screen.getByRole('combobox', { name: opts.setting }));
  const option = await screen.findByRole('option', { name: opts.option });
  await opts.user.click(option);
};

const openSettings = async () => {
  const opened = openApp({ path: '/settings' });
  await screen.findByRole('heading', { name: 'Settings' });

  return opened;
};

const isDark = () => {
  return document.documentElement.classList.contains('dark');
};

const takeACard = async (user: TUser) => {
  await revealCard({ user, card: 1, name: 'Ann' });
  await pressOk(user);
  await screen.findByText('Ann');
};

describe('settings', () => {
  test('the theme starts dark and light stays after a reload', async () => {
    const { user } = await openSettings();
    expect(isDark()).toBe(true);

    await choose({ user, setting: 'Theme', option: 'Light' });
    expect(isDark()).toBe(false);

    await reloadApp();
    await screen.findByRole('heading', { name: 'Settings' });
    expect(isDark()).toBe(false);
  });

  test('the language changes the text at once', async () => {
    const { user } = await openSettings();

    await choose({ user, setting: 'Language', option: 'Tiếng Việt' });

    await screen.findByRole('heading', { name: 'Thiết lập' });
    expect(document.documentElement.lang).toBe('vi');
  });

  test('the chosen timer length is used while describing', async () => {
    const { user } = await openSettings();
    await choose({ user, setting: 'Describe timer', option: '60 s' });
    await reloadApp();
    seedGame({ roles: ['civilian', 'civilian', 'undercover'], stage: 'describe' });
    window.history.replaceState(null, '', '/play');
    openApp({ path: '/play' });

    await screen.findByText('Now describing');
    expect(screen.getByText('60')).toBeDefined();
  });

  test('with sound on, taking a card makes a sound', async () => {
    seedGame({ roles: ['civilian', 'civilian', 'undercover'] });
    const { user } = openApp({ path: '/play' });

    await takeACard(user);

    expect(audio.notes).toBeGreaterThan(0);
  });

  test('with sound off, taking a card is silent, also after a reload', async () => {
    const { user } = await openSettings();
    const toggle = screen.getByRole('button', { name: 'Sound' });
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    await user.click(toggle);
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(toggle.textContent).toBe('Off');

    await reloadApp();
    seedGame({ roles: ['civilian', 'civilian', 'undercover'] });
    const again = openApp({ path: '/play' });
    await takeACard(again.user);

    expect(audio.notes).toBe(0);
  });

  test('clearing data asks first, then removes everything and goes home', async () => {
    const assign = spyOn(window.location, 'assign').mockImplementation(() => {});
    seedGroup({ name: 'Friends', members: ['Ann', 'Ben', 'Cat'] });
    const { user } = await openSettings();

    await user.click(screen.getByRole('button', { name: 'Clear app data' }));
    const dialog = screen.getByRole('dialog', { name: 'Clear all app data?' });
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    const stored2 = await readStorage();
    expect(stored2.game).toContain('Friends');
    expect(assign).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Clear app data' }));
    await user.click(screen.getByRole('button', { name: 'Clear data' }));

    await waitFor(() => {
      expect(assign).toHaveBeenCalledWith('/');
    });
    const stored = await readStorage();
    expect(stored).toEqual({ game: undefined, localItems: 0 });
    assign.mockRestore();
  });
});
