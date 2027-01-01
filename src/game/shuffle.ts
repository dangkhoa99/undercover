import { type TRng } from './game-types';

export class Shuffle {
  /** Fisher-Yates on a copy. */
  static run<Item>(opts: { items: readonly Item[]; rng: TRng }): Item[] {
    const shuffled = [...opts.items];

    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(opts.rng() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }

    return shuffled;
  }
}
