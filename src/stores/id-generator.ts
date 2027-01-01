export class IdGenerator {
  private static readonly RADIX = 36;
  /** Skips the "0." of a fraction. */
  private static readonly FRACTION_START = 2;

  /** Unique enough for one device. `crypto.randomUUID` is missing on plain http. */
  static create(): string {
    const time = Date.now().toString(this.RADIX);
    const random = Math.random().toString(this.RADIX).slice(this.FRACTION_START);

    return `${time}-${random}`;
  }
}
