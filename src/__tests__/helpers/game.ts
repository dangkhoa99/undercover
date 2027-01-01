import { ActionTypes, Roles, type TRole } from '@/constants';
import { GameCreator, GameEngine, type IGameState, type TGameAction, type TRng } from '@/game';

export const PAIR = { civilian: 'Coffee', undercover: 'Tea' };

export const firstRng: TRng = () => {
  return 0;
};

/** Mulberry32: the same seed always gives the same game. */
export const createSeededRng = (opts: { seed: number }): TRng => {
  let state = opts.seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);

    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
};

export const play = (state: IGameState, action: TGameAction, rng: TRng = firstRng): IGameState => {
  return GameEngine.reduce({ state, action, rng });
};

/** A dealt game with the roles fixed by seat (p0, p1…), no card picked yet. */
export const createDealtGame = (roles: readonly TRole[]): IGameState => {
  const state = GameCreator.create({
    playerCount: roles.length,
    roleConfig: { undercover: 1, mrWhite: 0 },
    wordPair: PAIR,
    rng: firstRng,
  });
  const words: Record<TRole, string | null> = {
    [Roles.CIVILIAN]: PAIR.civilian,
    [Roles.UNDERCOVER]: PAIR.undercover,
    [Roles.MR_WHITE]: null,
  };

  return {
    ...state,
    civilianWord: PAIR.civilian,
    undercoverWord: PAIR.undercover,
    players: state.players.map((player, seat) => {
      return { ...player, role: roles[seat], word: words[roles[seat]] };
    }),
  };
};

/** Every card picked: the describe phase of round 1. */
export const createDescribeGame = (roles: readonly TRole[]): IGameState => {
  let state = createDealtGame(roles);

  const seats = [...roles.keys()];

  for (const seat of seats) {
    state = play(state, {
      type: ActionTypes.CONFIRM_CARD,
      playerId: `p${seat}`,
      name: `P${seat}`,
    });
  }

  return state;
};

export const createVoteGame = (roles: readonly TRole[]): IGameState => {
  return play(createDescribeGame(roles), { type: ActionTypes.START_VOTE });
};

export const oust = (state: IGameState, playerId: string): IGameState => {
  return play(state, { type: ActionTypes.ELIMINATE, playerId });
};
