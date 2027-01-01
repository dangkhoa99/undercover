import { Phases, Roles } from '@/constants';
import { type IGameState, type IPlayer, type TRng } from './game-types';

export class RoundRules {
  static getAlivePlayers(opts: { state: IGameState }): IPlayer[] {
    return opts.state.players.filter((player) => {
      return player.alive;
    });
  }

  /**
   * Grid order of a round: speaking order first (fixed until the next round, so a player ousted
   * mid-round keeps their cell), then the players ousted in earlier rounds.
   */
  static getSeatingOrder(opts: { state: IGameState }): IPlayer[] {
    const { players, speakingOrder } = opts.state;
    const speaking = speakingOrder.flatMap((id) => {
      return players.filter((player) => {
        return player.id === id;
      });
    });
    const silent = players.filter((player) => {
      return !speakingOrder.includes(player.id);
    });

    return [...speaking, ...silent];
  }

  /** Infiltrators still in the game; shown to everyone during play. */
  static getRemainingInfiltrators(opts: { state: IGameState }): {
    undercover: number;
    mrWhite: number;
  } {
    const alive = this.getAlivePlayers(opts);

    const count = (role: string) => {
      return alive.filter((player) => {
        return player.role === role;
      }).length;
    };

    return { undercover: count(Roles.UNDERCOVER), mrWhite: count(Roles.MR_WHITE) };
  }

  /**
   * Starts describing with a random living player, then in seat order. Mr. White never opens a
   * round: with no clue heard yet they could only bluff, which hands the civilians the game.
   */
  static startDescribe(opts: { state: IGameState; round: number; rng: TRng }): IGameState {
    const { state, round, rng } = opts;
    const alive = this.getAlivePlayers({ state });
    const openers = alive.filter((player) => {
      return player.role !== Roles.MR_WHITE;
    });
    const pool = openers.length > 0 ? openers : alive;
    const first = pool[Math.floor(rng() * pool.length)];
    const start = alive.indexOf(first);
    const speakingOrder = [...alive.slice(start), ...alive.slice(0, start)].map((player) => {
      return player.id;
    });

    return { ...state, phase: Phases.DESCRIBE, round, speakingOrder };
  }
}
