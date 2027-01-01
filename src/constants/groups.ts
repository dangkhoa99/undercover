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

/** Background utility class of a group colour (tokens live in index.css). */
export class GroupColorClasses {
  static readonly BACKGROUND: Record<TGroupColor, string> = {
    [GroupColors.CORAL]: 'bg-group-coral',
    [GroupColors.PEACH]: 'bg-group-peach',
    [GroupColors.VIOLET]: 'bg-group-violet',
    [GroupColors.SKY]: 'bg-group-sky',
    [GroupColors.MINT]: 'bg-group-mint',
    [GroupColors.ROSE]: 'bg-group-rose',
  };
}
