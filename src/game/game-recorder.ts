import { type IGameState, type IGroup, type IPendingWord } from './game-types';
import { GroupRules } from './group-rules';
import { ScoreRules } from './score-rules';
import { WordHistory } from './word-history';

export class GameRecorder {
  /**
   * What a finished game leaves behind: points in its group and its word counted as played. The
   * first game of a new table creates a group, which takes over the table's word history.
   */
  static record(opts: {
    game: IGameState;
    groups: readonly IGroup[];
    groupId: string | null;
    /** Word history of the table without a group. */
    usedWords: string[];
    pendingWord: IPendingWord | null;
    isWordRepeated: boolean;
    /** Id of the group, when one has to be created. */
    newGroupId: string;
    now: number;
  }): { groups: IGroup[]; groupId: string; usedWords: string[] } {
    const { game, groups, groupId, usedWords, pendingWord, isWordRepeated, now } = opts;
    const existing = groups.find((group) => {
      return group.id === groupId;
    });
    const base = existing?.usedWords ?? usedWords;
    const history = pendingWord
      ? WordHistory.record({ history: base, ...pendingWord, isRepeated: isWordRepeated })
      : base;
    const group = existing ?? GroupRules.create({ id: opts.newGroupId, groups, members: [] });
    const updated = GroupRules.applyResult({
      group: { ...group, usedWords: history },
      players: game.players,
      points: ScoreRules.getScores({ state: game }),
      now,
    });
    const nextGroups = existing
      ? groups.map((other) => {
          return other.id === updated.id ? updated : other;
        })
      : [...groups, updated];

    return { groups: nextGroups, groupId: updated.id, usedWords: existing ? usedWords : [] };
  }
}
