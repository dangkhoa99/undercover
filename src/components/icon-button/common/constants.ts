/** Like iOS, a pressed glass button grows with a springy overshoot. */
export class Press {
  static readonly SCALE = 1.18;
  static readonly SPRING = { type: 'spring', stiffness: 380, damping: 14 } as const;
}
