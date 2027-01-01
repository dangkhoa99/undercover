import en from '@/i18n/locales/en.json';
import vi from '@/i18n/locales/vi.json';
import { describe, expect, test } from 'bun:test';

/** English has plural forms of a key (`_one`, `_other`) where Vietnamese has the key alone. */
const getKeys = (texts: Record<string, string>) => {
  const keys = Object.keys(texts).map((key) => {
    return key.replace(/_(zero|one|two|few|many|other)$/, '');
  });

  return [...new Set(keys)].sort();
};

describe('locale files', () => {
  test('English and Vietnamese have the same keys', () => {
    expect(getKeys(vi)).toEqual(getKeys(en));
  });

  test.each([
    ['en', en],
    ['vi', vi],
  ])('%s has a text for every key', (_language, texts) => {
    const missing = Object.entries(texts).filter(([, text]) => {
      return typeof text !== 'string' || text.trim() === '';
    });

    expect(missing).toEqual([]);
  });
});
