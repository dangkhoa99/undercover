import { type TLanguage } from '@/constants';

/** One list of `language:entryId` keys serves every language. */
export class WordHistory {
  private static readonly SEPARATOR = ':';

  static getUsedIds(opts: { history: readonly string[]; language: TLanguage }): string[] {
    const prefix = `${opts.language}${this.SEPARATOR}`;

    return opts.history
      .filter((key) => {
        return key.startsWith(prefix);
      })
      .map((key) => {
        return key.slice(prefix.length);
      });
  }

  /** `isRepeated`: every entry had been used, so this language starts over from this word. */
  static record(opts: {
    history: readonly string[];
    language: TLanguage;
    entryId: string;
    isRepeated: boolean;
  }): string[] {
    const { history, language, entryId, isRepeated } = opts;
    const prefix = `${language}${this.SEPARATOR}`;
    const added = `${prefix}${entryId}`;
    const others = history.filter((key) => {
      return !key.startsWith(prefix);
    });
    const same = history.filter((key) => {
      return !isRepeated && key.startsWith(prefix) && key !== added;
    });

    return [...others, ...same, added];
  }
}
