import { ApplicationError } from '@/common';
import { type IPickedWord, type IWordEntry, type TRng } from './game-types';

export class WordPicker {
  /**
   * A random entry that is not in `usedIds`. When every entry has been used the whole list is
   * open again and the pick is flagged, so a long session never runs dry.
   */
  static pick(opts: {
    entries: readonly IWordEntry[];
    usedIds: readonly string[];
    rng: TRng;
  }): IPickedWord {
    const { entries, usedIds, rng } = opts;

    if (entries.length === 0) {
      throw ApplicationError.getError({
        message: '[WordPicker][pick] no words available | pass at least one entry',
      });
    }

    const used = new Set(usedIds);
    const fresh = entries.filter((entry) => {
      return !used.has(entry.id);
    });
    const isRepeated = fresh.length === 0;
    const pool = isRepeated ? entries : fresh;
    const entry = pool[Math.floor(rng() * pool.length)];

    return { entry, pair: { civilian: entry.a, undercover: entry.b }, isRepeated };
  }
}
