import { NameProblems, type TNameProblem } from '@/constants';

export class NameRules {
  /** Case and surrounding spaces do not tell two names apart. */
  static isSameName(opts: { name: string; other: string }): boolean {
    return opts.name.trim().toLocaleLowerCase() === opts.other.trim().toLocaleLowerCase();
  }

  static getProblem(opts: { name: string; takenNames: readonly string[] }): TNameProblem | null {
    const { name, takenNames } = opts;

    if (name.trim() === '') {
      return NameProblems.EMPTY;
    }

    const isTaken = takenNames.some((other) => {
      return this.isSameName({ name, other });
    });

    return isTaken ? NameProblems.DUPLICATE : null;
  }
}
