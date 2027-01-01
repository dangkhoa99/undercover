import { type TConstValue } from './types';

/** Base of a class that lists string values. A static that is not a string is not a value. */
export class ConstClass {
  static values<ClassType extends typeof ConstClass>(this: ClassType): TConstValue<ClassType>[] {
    return Object.values(this).filter((value): value is TConstValue<ClassType> => {
      return typeof value === 'string';
    });
  }

  static isValid<ClassType extends typeof ConstClass>(
    this: ClassType,
    value: unknown,
  ): value is TConstValue<ClassType> {
    const values: unknown[] = this.values();

    return values.includes(value);
  }
}
