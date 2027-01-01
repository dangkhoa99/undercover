import { ApplicationError } from '@/common';
import { Difficulties, WordCategories } from '@/constants';
import { type IWordEntry, WordHistory, WordPicker } from '@/game';
import { describe, expect, test } from 'bun:test';
import { firstRng } from '../helpers/game';

const entry = (id: string, a: string, b: string): IWordEntry => {
  return { id, category: WordCategories.FOOD, difficulty: Difficulties.EASY, a, b };
};

const ENTRIES = [entry('x', 'A1', 'B1'), entry('y', 'A2', 'B2')];

const pick = (usedIds: readonly string[]) => {
  return WordPicker.pick({ entries: ENTRIES, usedIds, rng: firstRng });
};

describe('picking a word pair', () => {
  test('never repeats an entry until all were used', () => {
    expect(pick(['x']).entry.id).toBe('y');
  });

  test('maps a to the civilians and b to the undercover', () => {
    expect(pick([]).pair).toEqual({ civilian: 'A1', undercover: 'B1' });
  });

  test('refuses an empty list', () => {
    expect(() => {
      return WordPicker.pick({ entries: [], usedIds: [], rng: firstRng });
    }).toThrow(ApplicationError);
  });

  test('flags a repeat only when every entry was already used', () => {
    expect(pick(['x']).isRepeated).toBe(false);
    expect(pick(['x', 'y']).isRepeated).toBe(true);
  });
});

describe('used-word history', () => {
  const history = ['en:a', 'vi:b', 'en:c'];

  const record = (entryId: string, isRepeated: boolean) => {
    return WordHistory.record({ history, language: 'en', entryId, isRepeated });
  };

  test('keeps each language in its own slice of one list', () => {
    expect(WordHistory.getUsedIds({ history, language: 'en' })).toEqual(['a', 'c']);
  });

  test('appends a finished word without duplicating it', () => {
    expect(record('z', false)).toEqual(['vi:b', 'en:a', 'en:c', 'en:z']);
    expect(record('a', false)).toEqual(['vi:b', 'en:c', 'en:a']);
  });

  test('restarts that language when the pick was a repeat', () => {
    expect(record('a', true)).toEqual(['vi:b', 'en:a']);
  });
});
