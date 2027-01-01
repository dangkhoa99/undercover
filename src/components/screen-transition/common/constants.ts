import { AppRoutes } from '@/constants';

export class ScreenMotion {
  /** The screen underneath moves only a fraction of the width, like a UINavigationController push. */
  static readonly PARALLAX = '-28%';
  private static readonly EASE_X = 0.32;
  private static readonly EASE_Y = 0.72;
  static readonly TRANSITION = { duration: 0.45, ease: [this.EASE_X, this.EASE_Y, 0, 1] } as const;
  /** Stacking of the two screens while they move. */
  static readonly ABOVE = 2;
  static readonly BELOW = 1;
  static readonly SCRIM_OPACITY = 0.5;

  /** Push/pop transitions are a touch-device idiom; wide (desktop) screens just swap pages. */
  static readonly DESKTOP_QUERY = '(min-width: 1024px) and (hover: hover)';

  /** Navigation-stack depth per path; unknown paths (group edit) count as the deepest level. */
  private static readonly DEPTH: Record<string, number> = {
    [AppRoutes.HOME]: 0,
    [AppRoutes.SETUP]: 1,
    [AppRoutes.RULES]: 1,
    [AppRoutes.SETTINGS]: 1,
    [AppRoutes.GROUPS]: 2,
    [AppRoutes.PLAY]: 2,
    [AppRoutes.WORDS]: 2,
  };

  private static readonly DEPTH_DEFAULT = 3;

  /** How deep a screen sits in the navigation stack; deeper is "pushed", shallower "popped". */
  static getDepth(opts: { path: string }): number {
    return this.DEPTH[opts.path] ?? this.DEPTH_DEFAULT;
  }
}
