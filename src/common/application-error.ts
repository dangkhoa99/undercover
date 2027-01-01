/** The only way to build an error: `throw ApplicationError.getError({ message })`. */
export class ApplicationError extends Error {
  static getError(opts: { message: string }): ApplicationError {
    return new this(opts.message);
  }
}
