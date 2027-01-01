import { GroupColors } from '@/constants';
import { type IGroup } from '@/game';
import { useGameStore } from '@/stores';
import { beforeEach, describe, expect, test } from 'bun:test';

const store = () => {
  return useGameStore.getState();
};

const group = (id: string, members: string[]): IGroup => {
  return {
    id,
    number: 1,
    name: null,
    color: GroupColors.SKY,
    members,
    scores: {},
    usedWords: [],
    lastPlayed: null,
  };
};

beforeEach(() => {
  useGameStore.setState(useGameStore.getInitialState(), true);
});

describe('groups', () => {
  test('saving adds a new group and replaces one with the same id', () => {
    store().saveGroup({ group: group('a', ['An']) });
    store().saveGroup({ group: group('b', ['Binh']) });
    store().saveGroup({ group: group('a', ['Chi']) });

    expect(store().groups).toEqual([group('a', ['Chi']), group('b', ['Binh'])]);
  });

  test('selecting a group sizes the table to it, within the limits', () => {
    store().saveGroup({ group: group('a', ['An', 'Binh', 'Chi', 'Dung', 'Em']) });
    store().saveGroup({ group: group('b', ['An']) });
    store().setRoleConfig({ roleConfig: { undercover: 2, mrWhite: 0 } });

    store().selectGroup({ groupId: 'a' });

    expect(store().groupId).toBe('a');
    expect(store().playerCount).toBe(5);
    expect(store().roleConfig).toBeNull();

    store().selectGroup({ groupId: 'b' });

    expect(store().playerCount).toBe(3);
  });

  test('selecting none or an unknown group only clears the selection', () => {
    store().saveGroup({ group: group('a', ['An', 'Binh', 'Chi', 'Dung']) });
    store().selectGroup({ groupId: 'a' });

    store().selectGroup({ groupId: 'gone' });

    expect(store().groupId).toBeNull();
    expect(store().playerCount).toBe(4);
  });

  test('deleting the selected group clears the selection, another one keeps it', () => {
    store().saveGroup({ group: group('a', []) });
    store().saveGroup({ group: group('b', []) });
    store().selectGroup({ groupId: 'a' });

    store().deleteGroup({ groupId: 'b' });
    expect(store().groupId).toBe('a');

    store().deleteGroup({ groupId: 'a' });
    expect(store().groupId).toBeNull();
    expect(store().groups).toEqual([]);
  });
});

describe('custom words', () => {
  test('are added and removed per language', () => {
    store().addCustomWord({ language: 'en', a: 'Cat', b: 'Tiger' });
    const [added] = store().customWords.en;

    expect(added).toMatchObject({ a: 'Cat', b: 'Tiger', category: 'custom', difficulty: 'medium' });
    expect(added.id.startsWith('custom-')).toBe(true);
    expect(store().customWords.vi).toEqual([]);

    store().removeCustomWord({ language: 'vi', id: added.id });
    expect(store().customWords.en).toHaveLength(1);

    store().removeCustomWord({ language: 'en', id: added.id });
    expect(store().customWords.en).toEqual([]);
  });

  test('added in the same millisecond keep their own ids', () => {
    store().addCustomWord({ language: 'en', a: 'Cat', b: 'Tiger' });
    store().addCustomWord({ language: 'en', a: 'Dog', b: 'Wolf' });
    const [first, second] = store().customWords.en;

    expect(first.id).not.toBe(second.id);
  });
});
