/**
 * One tap, one action: for a moment after a screen, phase or dialog changed, a tap or key does
 * nothing, since it was aimed at what was there before (the second half of a double tap).
 */
export class InputGuard {
  /** In milliseconds, like the clock. */
  static readonly SETTLE_TIME = 400;

  private static changedAt = Number.NEGATIVE_INFINITY;

  static now(): number {
    return performance.now();
  }

  /** What is under the finger just changed. */
  static arm(): void {
    this.changedAt = this.now();
  }

  static isSettling(): boolean {
    return this.now() - this.changedAt < this.SETTLE_TIME;
  }
}
