import { ConstClass, type TConstValue } from '@/common';
import { Teams, type TTeam } from '@/constants';

/** The two steps of the pick dialog. */
export class PickSteps extends ConstClass {
  static readonly NAME = 'NAME';
  static readonly WORD = 'WORD';
}

export type TPickStep = TConstValue<typeof PickSteps>;

export class SpeakerTimer {
  /** From this number of seconds left, the number turns red and each second ticks. */
  static readonly WARNING_FROM = 5;
}

export class TurnBadgeMotion {
  static readonly SPRING = { type: 'spring', stiffness: 500, damping: 24 } as const;
  static readonly STAGGER = 0.04;
}

export class ScoreRowMotion {
  static readonly HIDDEN_Y = 12;
  static readonly BAR_FULL_PERCENT = 100;
  static readonly STAGGER = 0.05;
  static readonly TRANSITION = { duration: 0.25 } as const;
  static readonly BAR_TRANSITION = { duration: 0.6, delay: 0.2, ease: 'easeOut' } as const;
}

export class SplashStyle {
  static readonly TROPHY_INITIAL = { scale: 0, rotate: -20 };
  static readonly TROPHY_ANIMATE = { scale: 1, rotate: 0 };
  static readonly TROPHY_TRANSITION = {
    type: 'spring',
    stiffness: 260,
    damping: 14,
    delay: 0.1,
  } as const;

  /** Gradient of the splash per winning team. */
  static readonly BACKGROUND: Record<TTeam, string> = {
    [Teams.CIVILIANS]: 'from-splash-civilians-top to-splash-civilians-bottom',
    [Teams.INFILTRATORS]: 'from-splash-infiltrators-top to-splash-infiltrators-bottom',
    [Teams.MR_WHITE]: 'from-splash-mrwhite-top to-splash-mrwhite-bottom',
  };
}
