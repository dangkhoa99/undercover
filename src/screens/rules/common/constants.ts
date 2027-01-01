import { TeamKeys, Teams } from '@/constants';

/** Text keys of the rule lines, in reading order. */
export class RuleLines {
  static readonly ROUND = ['rules.round.1', 'rules.round.2', 'rules.round.3', 'rules.round.4'].map(
    (key) => {
      return { key };
    },
  );

  static readonly WIN = Teams.values().map((team) => {
    return { key: TeamKeys.WIN_RULE[team] };
  });

  static readonly TIPS = ['rules.tips.1', 'rules.tips.2', 'rules.tips.3'].map((key) => {
    return { key };
  });
}
