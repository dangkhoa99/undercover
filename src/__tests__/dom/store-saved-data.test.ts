import { useGameStore, useSettingsStore } from '@/stores';
import { afterEach, beforeEach, describe, expect, spyOn, test } from 'bun:test';
import * as idb from 'idb-keyval';
import { database } from '../helpers/setup-dom';

const KEY = 'undercover:game';

const report = spyOn(globalThis, 'reportError');

const consoleError = spyOn(console, 'error');

const store = () => {
  return useGameStore.getState();
};

/** Reads `saved` the way a page load does. */
const load = async (saved: string) => {
  database.set(KEY, saved);
  await useGameStore.persist.rehydrate();
};

const savedState = () => {
  return JSON.parse(String(database.get(KEY)));
};

beforeEach(() => {
  useGameStore.setState(useGameStore.getInitialState(), true);
  report.mockReset();
  report.mockImplementation(() => {});
  consoleError.mockReset();
});

afterEach(() => {
  database.clear();
});

describe('saved game', () => {
  test('is restored', async () => {
    await load(JSON.stringify({ version: 2, state: { playerCount: 5, groupId: 'a' } }));

    expect(store().isHydrated).toBe(true);
    expect(store().playerCount).toBe(5);
    expect(store().groupId).toBe('a');
  });

  test('is written with version 2 and without the hydration flag', () => {
    store().setPlayerCount({ playerCount: 6 });

    expect(savedState().version).toBe(2);
    expect(savedState().state.playerCount).toBe(6);
    expect(savedState().state).not.toHaveProperty('isHydrated');
  });

  test('of version 1 is dropped without an error', async () => {
    await load(
      JSON.stringify({
        version: 1,
        state: { playerCount: 5, game: { phase: 'vote' }, groups: [{ id: 'old' }] },
      }),
    );

    expect(store().isHydrated).toBe(true);
    expect(store().game).toBeNull();
    expect(store().groups).toEqual([]);
    expect(store().playerCount).toBe(8);
    expect(savedState().version).toBe(2);
    expect(report).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
  });

  test('with broken JSON starts clean and is reported', async () => {
    await load('{"state":');

    expect(store().isHydrated).toBe(true);
    expect(store().game).toBeNull();
    expect(report).toHaveBeenCalledTimes(1);
  });

  test('that cannot be read starts clean and is reported', async () => {
    const read = spyOn(idb, 'get').mockImplementationOnce(() => {
      return Promise.reject(new Error('blocked'));
    });

    await useGameStore.persist.rehydrate();
    read.mockRestore();

    expect(store().isHydrated).toBe(true);
    expect(report).toHaveBeenCalledTimes(1);
  });

  test('that cannot be written is reported, not thrown', async () => {
    const write = spyOn(idb, 'set').mockImplementation(() => {
      return Promise.reject(new Error('full'));
    });

    store().setPlayerCount({ playerCount: 6 });
    await Bun.sleep(0);
    write.mockRestore();

    expect(store().playerCount).toBe(6);
    expect(report).toHaveBeenCalledTimes(1);
  });
});

describe('saved settings', () => {
  test('from before survive', async () => {
    localStorage.setItem(
      'undercover:settings',
      JSON.stringify({ state: { describeSeconds: 60, sound: false, theme: 'light' }, version: 0 }),
    );

    await useSettingsStore.persist.rehydrate();

    const { describeSeconds, sound, theme } = useSettingsStore.getState();
    expect({ describeSeconds, sound, theme }).toEqual({
      describeSeconds: 60,
      sound: false,
      theme: 'light',
    });
  });

  test('are changed and saved', () => {
    const { setDescribeSeconds, setSound, setTheme } = useSettingsStore.getState();
    setDescribeSeconds({ seconds: 90 });
    setSound({ isOn: false });
    setTheme({ theme: 'light' });

    const saved = JSON.parse(localStorage.getItem('undercover:settings') ?? '');
    expect(saved.state).toEqual({ describeSeconds: 90, sound: false, theme: 'light' });
  });
});
