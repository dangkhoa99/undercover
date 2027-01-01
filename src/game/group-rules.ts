import { GroupColors } from '@/constants';
import { type IGroup } from './game-types';
import { NameRules } from './name-rules';

export class GroupRules {
  static getNextNumber(opts: { groups: readonly IGroup[] }): number {
    const numbers = opts.groups.map((group) => {
      return group.number;
    });

    return Math.max(0, ...numbers) + 1;
  }

  static create(opts: {
    id: string;
    groups: readonly IGroup[];
    members: readonly string[];
  }): IGroup {
    const number = this.getNextNumber(opts);
    const colors = GroupColors.values();

    return {
      id: opts.id,
      number,
      name: null,
      color: colors[(number - 1) % colors.length],
      members: [...opts.members],
      scores: {},
      usedWords: [],
      lastPlayed: null,
    };
  }

  /** The same group when the name is blank or already a member. */
  static addMember(opts: { group: IGroup; name: string }): IGroup {
    const { group, name } = opts;

    if (NameRules.getProblem({ name, takenNames: group.members })) {
      return group;
    }

    return { ...group, members: [...group.members, name.trim()] };
  }

  static removeMember(opts: { group: IGroup; name: string }): IGroup {
    const { group, name } = opts;
    const { [name]: _removed, ...scores } = group.scores;
    const members = group.members.filter((member) => {
      return member !== name;
    });

    return { ...group, members, scores };
  }

  /** Adds each player's points to the group totals, enrolling players who are not members yet. */
  static applyResult(opts: {
    group: IGroup;
    players: readonly { id: string; name: string }[];
    points: Readonly<Record<string, number>>;
    now: number;
  }): IGroup {
    const { players, points, now } = opts;
    let group = opts.group;
    const scores = { ...group.scores };

    for (const player of players) {
      group = this.addMember({ group, name: player.name });
      const member = this.findMember({ group, name: player.name }) ?? player.name;
      scores[member] = (scores[member] ?? 0) + (points[player.id] ?? 0);
    }

    return { ...group, scores, lastPlayed: now };
  }

  /** Names nobody has taken yet this game, in their original order. */
  static getUnclaimedNames(opts: {
    names: readonly string[];
    takenNames: readonly string[];
  }): string[] {
    return opts.names.filter((name) => {
      return !opts.takenNames.some((other) => {
        return NameRules.isSameName({ name, other });
      });
    });
  }

  /** 0 for a name the group does not know. */
  static getMemberScore(opts: { group: IGroup; name: string }): number {
    const member = this.findMember(opts);

    return member === undefined ? 0 : (opts.group.scores[member] ?? 0);
  }

  private static findMember(opts: { group: IGroup; name: string }): string | undefined {
    return opts.group.members.find((member) => {
      return NameRules.isSameName({ name: member, other: opts.name });
    });
  }
}
