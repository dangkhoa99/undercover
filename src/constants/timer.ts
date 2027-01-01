/** Seconds each player gets to describe their word; 0 turns the timer off. */
export class TimerSettings {
  static readonly OPTIONS: readonly number[] = [0, 30, 60, 90];
  static readonly DEFAULT = 0;
}
