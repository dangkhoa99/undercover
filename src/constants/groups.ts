import { ConstClass, type TConstValue } from '@/common';

/** In the order new groups take them. */
export class GroupColors extends ConstClass {
  static readonly CORAL = 'CORAL';
  static readonly PEACH = 'PEACH';
  static readonly VIOLET = 'VIOLET';
  static readonly SKY = 'SKY';
  static readonly MINT = 'MINT';
  static readonly ROSE = 'ROSE';
}

export type TGroupColor = TConstValue<typeof GroupColors>;
