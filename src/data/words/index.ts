import { ApplicationError } from '@/common';
import { Difficulties, Languages, type TLanguage, WordCategories } from '@/constants';
import { type IWordEntry } from '@/game';

const FILES = import.meta.glob<Pick<IWordEntry, 'id' | 'a' | 'b'>[]>('./*/*/*.json', {
  eager: true,
  import: 'default',
});

export class BuiltInWords {
  private static readonly PATH = /^\.\/([^/]+)\/([^/]+)\/([^/]+)\.json$/;

  /** Every built-in pair per language; category and difficulty come from the file path. */
  static readonly BY_LANGUAGE: Record<TLanguage, IWordEntry[]> = this.collect();

  private static collect(): Record<TLanguage, IWordEntry[]> {
    const words: Record<TLanguage, IWordEntry[]> = { [Languages.EN]: [], [Languages.VI]: [] };
    const files = Object.entries(FILES);

    for (const [path, pairs] of files) {
      const [, language, category, difficulty] = this.PATH.exec(path) ?? [];

      if (
        !Languages.isValid(language) ||
        !WordCategories.isValid(category) ||
        !Difficulties.isValid(difficulty)
      ) {
        throw ApplicationError.getError({
          message: `[BuiltInWords][collect] unknown word file ${path} | name it <language>/<category>/<difficulty>.json`,
        });
      }

      for (const pair of pairs) {
        words[language].push({ ...pair, category, difficulty });
      }
    }

    return words;
  }
}

/** The old code reads this name; it goes away with that code. */
export const WORDS = BuiltInWords.BY_LANGUAGE;
