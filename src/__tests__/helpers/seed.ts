import {
  DatabaseKeys,
  GroupColors,
  LocalStorageKeys,
  Phases,
  Roles,
  type TRole,
} from '@/constants';
import { type IGameState, type IPlayer } from '@/game';
// The only DOM-test code that touches stores and storage: the tests stay valid when those move.
import { i18n } from '@/i18n';
import { useGameStore, useSettingsStore } from '@/stores';
import { cleanup } from '@testing-library/react';
import { afterEach, spyOn } from 'bun:test';
import * as idb from 'idb-keyval';

const ROLES = {
  civilian: Roles.CIVILIAN,
  undercover: Roles.UNDERCOVER,
  mrWhite: Roles.MR_WHITE,
} satisfies Record<string, TRole>;

export type TSeedRole = keyof typeof ROLES;

const STAGES = { pick: Phases.REVEAL, describe: Phases.DESCRIBE, vote: Phases.VOTE } as const;

export const SEED_WORDS = { civilian: 'Mango', undercover: 'Papaya' };

const WORD_OF: Record<TSeedRole, string | null> = {
  civilian: SEED_WORDS.civilian,
  undercover: SEED_WORDS.undercover,
  mrWhite: null,
};

/**
 * Puts a running game with known roles and words into the app. `pick` = every card face down;
 * `describe` and `vote` = every card taken, speaking in seat order (Mr. White never first).
 */
export const seedGame = (opts: {
  roles: TSeedRole[];
  names?: string[];
  stage?: keyof typeof STAGES;
}) => {
  const { roles, names = [], stage = 'pick' } = opts;
  const picking = stage === 'pick';

  const players: IPlayer[] = roles.map((role, seat) => {
    return {
      id: `p${seat}`,
      name: names[seat] ?? `Player ${seat + 1}`,
      role: ROLES[role],
      word: WORD_OF[role],
      alive: true,
      revealed: !picking,
    };
  });

  const first = roles.findIndex((role) => {
    return role !== 'mrWhite';
  });
  const speaking = [...players.slice(first), ...players.slice(0, first)].map((player) => {
    return player.id;
  });

  const game: IGameState = {
    players,
    civilianWord: SEED_WORDS.civilian,
    undercoverWord: SEED_WORDS.undercover,
    phase: STAGES[stage],
    round: picking ? 0 : 1,
    speakingOrder: picking ? [] : speaking,
    pendingGuesser: null,
    history: [],
    winner: null,
  };

  useGameStore.setState({
    game,
    playerCount: roles.length,
    pickQueue: [],
    isWordRepeated: false,
    pendingWord: { language: 'en', entryId: 'seeded' },
  });
};

/** The two words of the running game, for games the app dealt itself. */
export const currentWords = () => {
  const game = useGameStore.getState().game;

  return game ? [game.civilianWord, game.undercoverWord] : [];
};

export const seedGroup = (opts: { name: string | null; members: string[] }) => {
  const { groups, saveGroup } = useGameStore.getState();

  saveGroup({
    group: {
      id: `group-${opts.name}`,
      number: groups.length + 1,
      name: opts.name,
      color: GroupColors.CORAL,
      members: opts.members,
      scores: {},
      usedWords: [],
      lastPlayed: null,
    },
  });
};

/** Setup values the controls of the setup page cannot reach. */
export const seedSetup = (opts: { players: number; undercover: number; mrWhite: number }) => {
  useGameStore.setState({
    playerCount: opts.players,
    roleConfig: { undercover: opts.undercover, mrWhite: opts.mrWhite },
  });
};

export const seedDescribeTimer = (opts: { seconds: number }) => {
  useSettingsStore.getState().setDescribeSeconds(opts);
};

/**
 * Starts over and reads the device as a page load does. `game` is the raw saved game, or the
 * error the read fails with; returns what the app reported.
 */
export const bootFromStorage = async (opts: { game: string | Error | null }) => {
  cleanup();
  const settings = localStorage.getItem(LocalStorageKeys.SETTINGS);
  const report = spyOn(globalThis, 'reportError').mockImplementation(() => {});

  useGameStore.setState(useGameStore.getInitialState(), true);
  useSettingsStore.setState(useSettingsStore.getInitialState(), true);

  if (settings !== null) {
    localStorage.setItem(LocalStorageKeys.SETTINGS, settings);
  }

  // The language is detected at start-up.
  await i18n.changeLanguage();

  const { game } = opts;
  const read =
    game instanceof Error
      ? spyOn(idb, 'get').mockImplementationOnce(() => {
          return Promise.reject(game);
        })
      : null;

  if (typeof game === 'string') {
    await idb.set(DatabaseKeys.GAME, game);
  }

  await Promise.all([useGameStore.persist.rehydrate(), useSettingsStore.persist.rehydrate()]);
  read?.mockRestore();
  const reported = report.mock.calls.length;
  report.mockRestore();

  return { reported };
};

/** Unmounts the page and reads everything back from storage, as a browser reload does. */
export const reloadStorage = async () => {
  const game = await idb.get<string>(DatabaseKeys.GAME);

  await bootFromStorage({ game: game ?? null });
};

/** What the app has kept on this device. */
export const readStorage = async () => {
  const game = await idb.get<string>(DatabaseKeys.GAME);

  return { game, localItems: localStorage.length };
};

/** Counts the times the app changes the running game from now on. */
export const countGameChanges = () => {
  const counted = { changes: 0 };
  const stop = useGameStore.subscribe((state, previous) => {
    if (state.game !== previous.game) {
      counted.changes += 1;
    }
  });
  afterEach(stop);

  return counted;
};
