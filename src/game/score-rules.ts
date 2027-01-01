import { RolePoints, Roles, Teams, type TRole, type TTeam } from '@/constants';
import { type IGameState } from './game-types';

export class ScoreRules {
  /** Infiltrators win together, so both their roles score. */
  private static readonly WINNING_ROLES: Record<TTeam, readonly TRole[]> = {
    [Teams.CIVILIANS]: [Roles.CIVILIAN],
    [Teams.INFILTRATORS]: [Roles.UNDERCOVER, Roles.MR_WHITE],
    [Teams.MR_WHITE]: [Roles.MR_WHITE],
  };

  /** Points per player id. Every player of the winning side scores, alive or not. */
  static getScores(opts: { state: IGameState }): Record<string, number> {
    const { winner, players } = opts.state;
    const winningRoles = winner ? this.WINNING_ROLES[winner] : [];

    return Object.fromEntries(
      players.map((player) => {
        const points = winningRoles.includes(player.role) ? RolePoints.BY_ROLE[player.role] : 0;

        return [player.id, points];
      }),
    );
  }
}
