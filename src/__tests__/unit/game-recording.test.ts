import { GroupColors, Languages, Roles } from '@/constants';
import { GameRecorder, type IGroup } from '@/game';
import { describe, expect, test } from 'bun:test';
import { createVoteGame, oust } from '../helpers/game';

/** Civilians won: p0 and p1 score 3, the undercover p2 scores nothing. */
const FINISHED = oust(
  createVoteGame([Roles.CIVILIAN, Roles.CIVILIAN, Roles.CIVILIAN, Roles.UNDERCOVER]),
  'p3',
);

const group: IGroup = {
  id: 'g',
  number: 1,
  name: 'Office',
  color: GroupColors.CORAL,
  members: ['p0', 'Zed'],
  scores: { p0: 4, Zed: 1 },
  usedWords: ['en:old'],
  lastPlayed: null,
};

const record = (opts: {
  groups: readonly IGroup[];
  groupId: string | null;
  entryId?: string;
  isWordRepeated?: boolean;
}) => {
  return GameRecorder.record({
    game: FINISHED,
    groups: opts.groups,
    groupId: opts.groupId,
    usedWords: ['en:table'],
    pendingWord: { language: Languages.EN, entryId: opts.entryId ?? 'new' },
    isWordRepeated: opts.isWordRepeated ?? false,
    newGroupId: 'made',
    now: 50,
  });
};

describe('recording a finished game', () => {
  test('creates a group on the first game, with the table word history', () => {
    const result = record({ groups: [], groupId: null });

    expect(result.groupId).toBe('made');
    expect(result.usedWords).toEqual([]);
    expect(result.groups).toEqual([
      {
        id: 'made',
        number: 1,
        name: null,
        color: GroupColors.CORAL,
        members: ['P0', 'P1', 'P2', 'P3'],
        scores: { P0: 3, P1: 3, P2: 3, P3: 0 },
        usedWords: ['en:table', 'en:new'],
        lastPlayed: 50,
      },
    ]);
  });

  test('scores into the selected group, matching names that differ in case', () => {
    const other = { ...group, id: 'other', number: 2 };
    const result = record({ groups: [group, other], groupId: 'g' });
    const [updated, untouched] = result.groups;

    expect(result.groupId).toBe('g');
    expect(result.usedWords).toEqual(['en:table']);
    expect(untouched).toBe(other);
    expect(updated.members).toEqual(['p0', 'Zed', 'P1', 'P2', 'P3']);
    expect(updated.scores).toEqual({ p0: 7, Zed: 1, P1: 3, P2: 3, P3: 0 });
    expect(updated.usedWords).toEqual(['en:old', 'en:new']);
    expect(updated.lastPlayed).toBe(50);
  });

  test('lists a word played again only once', () => {
    const result = record({ groups: [group], groupId: 'g', entryId: 'old' });

    expect(result.groups[0].usedWords).toEqual(['en:old']);
  });

  test('restarts the history when every pair had been used', () => {
    const full = { ...group, usedWords: ['en:old', 'vi:keep', 'en:more'] };
    const result = record({
      groups: [full],
      groupId: 'g',
      entryId: 'old',
      isWordRepeated: true,
    });

    expect(result.groups[0].usedWords).toEqual(['vi:keep', 'en:old']);
  });

  test('keeps the history when no word is pending', () => {
    const result = GameRecorder.record({
      game: FINISHED,
      groups: [group],
      groupId: 'g',
      usedWords: [],
      pendingWord: null,
      isWordRepeated: false,
      newGroupId: 'made',
      now: 50,
    });

    expect(result.groups[0].usedWords).toEqual(['en:old']);
  });
});
