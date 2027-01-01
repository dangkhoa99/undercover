import { ApplicationError } from '@/common';
import { type IRoleConfig, Phases, PlayerDefaults, Roles, type TRole } from '@/constants';
import { type IGameState, type IPlayer, type IWordPair, type TRng } from './game-types';
import { RoleSetup } from './role-setup';
import { Shuffle } from './shuffle';

export class GameCreator {
  /** Chance that the first word of a pair becomes the civilian word. */
  private static readonly CIVILIAN_WORD_CHANCE = 0.5;

  static create(opts: {
    playerCount: number;
    roleConfig: IRoleConfig;
    wordPair: IWordPair;
    rng: TRng;
  }): IGameState {
    const { playerCount, roleConfig, wordPair, rng } = opts;
    const problem = RoleSetup.getProblem({ playerCount, roleConfig });

    if (problem) {
      throw ApplicationError.getError({
        message: `[GameCreator][create] invalid setup ${problem} | check RoleSetup.getProblem first`,
      });
    }

    const [civilianWord, undercoverWord] =
      rng() < this.CIVILIAN_WORD_CHANCE
        ? [wordPair.civilian, wordPair.undercover]
        : [wordPair.undercover, wordPair.civilian];
    const words: Record<TRole, string | null> = {
      [Roles.CIVILIAN]: civilianWord,
      [Roles.UNDERCOVER]: undercoverWord,
      [Roles.MR_WHITE]: null,
    };
    const counts: Record<TRole, number> = {
      [Roles.CIVILIAN]: playerCount - roleConfig.undercover - roleConfig.mrWhite,
      [Roles.UNDERCOVER]: roleConfig.undercover,
      [Roles.MR_WHITE]: roleConfig.mrWhite,
    };
    const deck = Roles.values().flatMap((role) => {
      return Array.from({ length: counts[role] }, (): TRole => {
        return role;
      });
    });
    const roles = Shuffle.run({ items: deck, rng });
    const players = roles.map((role, seat): IPlayer => {
      return {
        id: `${PlayerDefaults.ID_PREFIX}${seat}`,
        name: `${PlayerDefaults.NAME_PREFIX} ${seat + 1}`,
        role,
        word: words[role],
        alive: true,
        revealed: false,
      };
    });

    return {
      players,
      civilianWord,
      undercoverWord,
      phase: Phases.REVEAL,
      round: 0,
      speakingOrder: [],
      pendingGuesser: null,
      history: [],
      winner: null,
    };
  }
}
