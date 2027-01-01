import { ApplicationError } from '@/common';
import {
  type IRoleConfig,
  PlayerLimits,
  RoleLimits,
  RoleSetupProblems,
  type TRoleSetupProblem,
} from '@/constants';

export class RoleSetup {
  static isValidPlayerCount(opts: { playerCount: number }): boolean {
    const { playerCount } = opts;

    return (
      Number.isInteger(playerCount) &&
      playerCount >= PlayerLimits.MIN &&
      playerCount <= PlayerLimits.MAX
    );
  }

  /** The table size for a group: its member count, kept within the limits. */
  static toPlayerCount(opts: { memberCount: number }): number {
    return Math.min(PlayerLimits.MAX, Math.max(PlayerLimits.MIN, opts.memberCount));
  }

  static getSuggested(opts: { playerCount: number }): IRoleConfig {
    const suggested = RoleLimits.SUGGESTED[opts.playerCount];

    if (!suggested) {
      throw ApplicationError.getError({
        message: `[RoleSetup][getSuggested] no roles for ${opts.playerCount} players | pass a count within PlayerLimits`,
      });
    }

    return { ...suggested };
  }

  /** Upper bounds of the role picker. */
  static getLimits(opts: { playerCount: number }): { infiltrators: number; perRole: number } {
    return {
      infiltrators: Math.floor(opts.playerCount / RoleLimits.INFILTRATOR_DIVISOR),
      perRole: Math.floor((opts.playerCount - 1) / RoleLimits.INFILTRATOR_DIVISOR),
    };
  }

  /** The first broken rule, or `null` when the setup is playable. */
  static getProblem(opts: {
    playerCount: number;
    roleConfig: IRoleConfig;
  }): TRoleSetupProblem | null {
    const { playerCount, roleConfig } = opts;

    if (!this.isValidPlayerCount({ playerCount })) {
      return RoleSetupProblems.PLAYER_COUNT;
    }

    const { undercover, mrWhite } = roleConfig;
    const isWhole = [undercover, mrWhite].every((count) => {
      return Number.isInteger(count) && count >= 0;
    });

    if (!isWhole) {
      return RoleSetupProblems.INVALID_NUMBER;
    }

    if (undercover + mrWhite < RoleLimits.MIN_INFILTRATORS) {
      return RoleSetupProblems.NO_INFILTRATOR;
    }

    const limits = this.getLimits({ playerCount });

    if (undercover + mrWhite > limits.infiltrators) {
      return RoleSetupProblems.TOO_MANY_INFILTRATORS;
    }

    if (undercover > limits.perRole || mrWhite > limits.perRole) {
      return RoleSetupProblems.TOO_MANY_OF_ROLE;
    }

    return null;
  }
}
