import { GroupColors, type TGroupColor } from './groups';
import { Teams, type TTeam } from './phases';
import { NameProblems, type TNameProblem } from './players';
import { Roles, RoleSetupProblems, type TRole, type TRoleSetupProblem } from './roles';

/** Text keys of the raw values: a code such as `100_UNDERCOVER` is never shown. */
export class RoleKeys {
  static readonly NAME: Record<TRole, string> = {
    [Roles.CIVILIAN]: 'roles.000_CIVILIAN',
    [Roles.UNDERCOVER]: 'roles.100_UNDERCOVER',
    [Roles.MR_WHITE]: 'roles.200_MR_WHITE',
  };

  static readonly RULE: Record<TRole, string> = {
    [Roles.CIVILIAN]: 'rules.roles.000_CIVILIAN',
    [Roles.UNDERCOVER]: 'rules.roles.100_UNDERCOVER',
    [Roles.MR_WHITE]: 'rules.roles.200_MR_WHITE',
  };

  static readonly ELIMINATED: Record<TRole, string> = {
    [Roles.CIVILIAN]: 'play.elimination.000_CIVILIAN',
    [Roles.UNDERCOVER]: 'play.elimination.100_UNDERCOVER',
    [Roles.MR_WHITE]: 'play.elimination.200_MR_WHITE',
  };
}

export class TeamKeys {
  static readonly WINS: Record<TTeam, string> = {
    [Teams.CIVILIANS]: 'play.result.civilians',
    [Teams.INFILTRATORS]: 'play.result.infiltrators',
    [Teams.MR_WHITE]: 'play.result.mrWhite',
  };

  static readonly WIN_RULE: Record<TTeam, string> = {
    [Teams.CIVILIANS]: 'rules.win.civilians',
    [Teams.INFILTRATORS]: 'rules.win.infiltrators',
    [Teams.MR_WHITE]: 'rules.win.mrWhite',
  };
}

export class RoleSetupProblemKeys {
  static readonly MESSAGE: Record<TRoleSetupProblem, string> = {
    [RoleSetupProblems.PLAYER_COUNT]: 'setup.errors.playerCount',
    [RoleSetupProblems.INVALID_NUMBER]: 'setup.errors.invalidNumber',
    [RoleSetupProblems.NO_INFILTRATOR]: 'setup.errors.noInfiltrator',
    [RoleSetupProblems.TOO_MANY_INFILTRATORS]: 'setup.errors.tooManyInfiltrators',
    [RoleSetupProblems.TOO_MANY_OF_ROLE]: 'setup.errors.tooManyOfRole',
  };
}

export class NameProblemKeys {
  static readonly MESSAGE: Record<TNameProblem, string> = {
    [NameProblems.EMPTY]: 'play.cards.emptyName',
    [NameProblems.DUPLICATE]: 'play.cards.duplicateName',
  };
}

export class GroupColorKeys {
  static readonly NAME: Record<TGroupColor, string> = {
    [GroupColors.CORAL]: 'groups.colors.coral',
    [GroupColors.PEACH]: 'groups.colors.peach',
    [GroupColors.VIOLET]: 'groups.colors.violet',
    [GroupColors.SKY]: 'groups.colors.sky',
    [GroupColors.MINT]: 'groups.colors.mint',
    [GroupColors.ROSE]: 'groups.colors.rose',
  };
}
