import { Roles, Teams, type TTeam } from '@/constants';
import { type IPlayer } from './game-types';

export class WinRules {
  /** Infiltrators win once no more than this many civilians are alive. */
  private static readonly CIVILIANS_LEFT_TO_LOSE = 1;

  /** `null` while the game goes on. A right guess by Mr. White is decided by the engine. */
  static getWinner(opts: { players: readonly IPlayer[] }): TTeam | null {
    const alive = opts.players.filter((player) => {
      return player.alive;
    });
    const civilians = alive.filter((player) => {
      return player.role === Roles.CIVILIAN;
    }).length;

    if (civilians === alive.length) {
      return Teams.CIVILIANS;
    }

    return civilians <= this.CIVILIANS_LEFT_TO_LOSE ? Teams.INFILTRATORS : null;
  }
}
