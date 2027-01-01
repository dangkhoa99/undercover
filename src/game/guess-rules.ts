export class GuessRules {
  /** Lenient on case and spaces, strict on accents: a Vietnamese tone changes the word. */
  static isCorrect(opts: { guess: string; word: string }): boolean {
    return this.toComparable({ text: opts.guess }) === this.toComparable({ text: opts.word });
  }

  private static toComparable(opts: { text: string }): string {
    return opts.text.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase();
  }
}
