/** A row grows in and shrinks away. */
export class MemberRowMotion {
  static readonly TRANSITION = { duration: 0.18 } as const;
  static readonly HIDDEN = { height: 0, opacity: 0, overflow: 'hidden' } as const;
  static readonly SHOWN = {
    height: 'auto',
    opacity: 1,
    transitionEnd: { overflow: 'visible' },
  } as const;
}
