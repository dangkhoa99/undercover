import { Difficulties, Languages, WordCategories } from '@/constants';
import { BuiltInWords } from '@/data/words';
import { describe, expect, test } from 'bun:test';

const MAX_WORD_LENGTH = 20;

const MAX_WORD_USES = 2;

describe.each(Languages.values())('%s word list', (language) => {
  const entries = BuiltInWords.BY_LANGUAGE[language];

  test('has unique ids and distinct, short words', () => {
    const ids = new Set(
      entries.map((entry) => {
        return entry.id;
      }),
    );

    expect(ids.size).toBe(entries.length);

    for (const entry of entries) {
      expect(entry.a.toLowerCase()).not.toBe(entry.b.toLowerCase());
      expect(entry.a.length).toBeLessThanOrEqual(MAX_WORD_LENGTH);
      expect(entry.b.length).toBeLessThanOrEqual(MAX_WORD_LENGTH);
    }
  });

  test('has no repeated pair and reuses a word at most twice', () => {
    const pairs = new Set<string>();
    const uses = new Map<string, number>();

    for (const entry of entries) {
      const words = [entry.a.toLowerCase(), entry.b.toLowerCase()].sort();
      pairs.add(words.join('|'));

      for (const word of words) {
        uses.set(word, (uses.get(word) ?? 0) + 1);
      }
    }

    expect(pairs.size).toBe(entries.length);
    expect(Math.max(...uses.values())).toBeLessThanOrEqual(MAX_WORD_USES);
  });

  test('covers every category and difficulty', () => {
    const categories = new Set(
      entries.map((entry) => {
        return entry.category;
      }),
    );
    const difficulties = new Set(
      entries.map((entry) => {
        return entry.difficulty;
      }),
    );

    expect([...categories].sort()).toEqual([...WordCategories.values()].sort());
    expect([...difficulties].sort()).toEqual([...Difficulties.values()].sort());
  });
});
