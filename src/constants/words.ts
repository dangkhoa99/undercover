import { ConstClass, type TConstValue } from '@/common';

/** Folder and file names under `src/data/words`. */
export class WordCategories extends ConstClass {
  static readonly ANIMAL = 'animal';
  static readonly CLOTHING = 'clothing';
  static readonly DRINK = 'drink';
  static readonly ENTERTAINMENT = 'entertainment';
  static readonly FESTIVAL = 'festival';
  static readonly FOOD = 'food';
  static readonly HEALTH = 'health';
  static readonly HOBBY = 'hobby';
  static readonly HOME = 'home';
  static readonly JOB = 'job';
  static readonly MUSIC = 'music';
  static readonly NATURE = 'nature';
  static readonly OBJECT = 'object';
  static readonly PLACE = 'place';
  static readonly SCHOOL = 'school';
  static readonly SHOPPING = 'shopping';
  static readonly SPORT = 'sport';
  static readonly TECHNOLOGY = 'technology';
  static readonly TRAVEL = 'travel';
  static readonly VEHICLE = 'vehicle';
}

export type TWordCategory = TConstValue<typeof WordCategories>;

export class Difficulties extends ConstClass {
  static readonly EASY = 'easy';
  static readonly MEDIUM = 'medium';
  static readonly HARD = 'hard';
}

export type TDifficulty = TConstValue<typeof Difficulties>;

/** Pairs written by the player. */
export class CustomWords {
  static readonly CATEGORY = 'custom';
  static readonly ID_PREFIX = 'custom-';
}

export class WordLimits {
  static readonly MAX_LENGTH = 24;
}
