// The only test code that touches stores and storage: the DOM tests stay valid when those move.
import { ROLE } from '@/const/roles';
import { STORAGE } from '@/const/storage';
import type { GameState, Player, Role } from '@/game/types';
import { useGameStore } from '@/store/gameStore';
import { useSettingsStore } from '@/store/settingsStore';
import { cleanup } from '@testing-library/react';
import { get, set } from 'idb-keyval';

export const SEED_WORDS = { civilian: 'Mango', undercover: 'Papaya' };

const ROLES = {
  civilian: ROLE.CIVILIAN,
  undercover: ROLE.UNDERCOVER,
  mrWhite: ROLE.MR_WHITE,
} satisfies Record<string, Role>;

export type TSeedRole = keyof typeof ROLES;

const STAGES = { pick: 'reveal', describe: 'describe', vote: 'vote' } as const;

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

  const players: Player[] = roles.map((role, seat) => {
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

  const game: GameState = {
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
    wordRepeated: false,
    pendingWord: { language: 'en', entryId: 'seeded' },
  });
};

/** The two words of the running game, for games the app dealt itself. */
export const currentWords = () => {
  const game = useGameStore.getState().game;

  return game ? [game.civilianWord, game.undercoverWord] : [];
};

export const seedGroup = (opts: { name: string; members: string[] }) => {
  useGameStore.getState().saveGroup({
    id: `group-${opts.name}`,
    number: useGameStore.getState().groups.length + 1,
    name: opts.name,
    color: 'coral',
    members: opts.members,
    scores: {},
    usedWords: [],
    lastPlayed: null,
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
  useSettingsStore.getState().setDescribeSeconds(opts.seconds);
};

/** Unmounts the page and reads everything back from storage, as a browser reload does. */
export const reloadStorage = async () => {
  cleanup();
  const game = await get<string>(STORAGE.GAME_KEY);
  const settings = localStorage.getItem(STORAGE.SETTINGS_KEY);

  useGameStore.setState(useGameStore.getInitialState(), true);
  useSettingsStore.setState(useSettingsStore.getInitialState(), true);

  await set(STORAGE.GAME_KEY, game);

  if (settings !== null) {
    localStorage.setItem(STORAGE.SETTINGS_KEY, settings);
  }

  await Promise.all([useGameStore.persist.rehydrate(), useSettingsStore.persist.rehydrate()]);
};

/** What the app has kept on this device. */
export const readStorage = async () => {
  const game = await get<string>(STORAGE.GAME_KEY);

  return { game, localItems: localStorage.length };
};
