import { GroupColors } from '@/constants';
import { GroupRules, type IGroup } from '@/game';
import { describe, expect, test } from 'bun:test';

const group: IGroup = {
  id: 'g',
  number: 1,
  name: null,
  color: GroupColors.CORAL,
  members: ['Khoa', 'Binh'],
  scores: { Khoa: 2, Binh: 6 },
  usedWords: [],
  lastPlayed: null,
};

describe('groups', () => {
  test('add new members but ignore blanks and case or space duplicates', () => {
    expect(GroupRules.addMember({ group, name: ' An ' }).members).toEqual(['Khoa', 'Binh', 'An']);
    expect(GroupRules.addMember({ group, name: ' khoa ' })).toBe(group);
    expect(GroupRules.addMember({ group, name: '   ' })).toBe(group);
  });

  test('removing a member also drops their score', () => {
    const next = GroupRules.removeMember({ group, name: 'Khoa' });

    expect(next.members).toEqual(['Binh']);
    expect(next.scores).toEqual({ Binh: 6 });
  });

  test('list the names nobody has taken yet, keeping order', () => {
    expect(
      GroupRules.getUnclaimedNames({ names: ['Khoa', 'Binh', 'An'], takenNames: ['binh'] }),
    ).toEqual(['Khoa', 'An']);
  });

  test('are numbered after the highest number, even when one in the middle was deleted', () => {
    expect(GroupRules.getNextNumber({ groups: [] })).toBe(1);
    expect(GroupRules.getNextNumber({ groups: [group, { ...group, id: 'h', number: 3 }] })).toBe(4);
  });

  test('start empty, with the color that follows their number', () => {
    expect(GroupRules.create({ id: 'h', groups: [group], members: ['An'] })).toEqual({
      id: 'h',
      number: 2,
      name: null,
      color: GroupColors.PEACH,
      members: ['An'],
      scores: {},
      usedWords: [],
      lastPlayed: null,
    });
    const seventh = GroupRules.create({
      id: 'i',
      groups: [{ ...group, number: 6 }],
      members: [],
    });

    expect(seventh.color).toBe(GroupColors.CORAL);
  });

  test('add game points to the totals, matching names loosely and enrolling newcomers', () => {
    const next = GroupRules.applyResult({
      group,
      players: [
        { id: 'p0', name: 'khoa ' },
        { id: 'p1', name: 'An' },
      ],
      points: { p0: 10, p1: 2 },
      now: 123,
    });

    expect(next.scores).toEqual({ Khoa: 12, Binh: 6, An: 2 });
    expect(next.members).toEqual(['Khoa', 'Binh', 'An']);
    expect(next.lastPlayed).toBe(123);
  });

  test('give 0 to a name they do not know', () => {
    expect(GroupRules.getMemberScore({ group, name: 'binh' })).toBe(6);
    expect(GroupRules.getMemberScore({ group, name: 'An' })).toBe(0);
  });
});
