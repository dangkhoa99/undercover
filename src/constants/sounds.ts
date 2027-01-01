import { ConstClass, type TConstValue } from '@/common';

export class Sounds extends ConstClass {
  static readonly FLIP = 'FLIP';
  static readonly ELIMINATE = 'ELIMINATE';
  static readonly WIN = 'WIN';
  static readonly TICK = 'TICK';
  static readonly TIME_UP = 'TIME_UP';
}

export type TSound = TConstValue<typeof Sounds>;

export class SoundSettings {
  static readonly DEFAULT_ON = true;
}
