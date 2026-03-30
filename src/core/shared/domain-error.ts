export class DomainError {
  public readonly code: string;
  public readonly message: string;
  public readonly causes: DomainError[] | null;

  constructor(
    code: string,
    message: string,
    causes: DomainError[] | null = null,
  ) {
    this.code = code;
    this.message = message;
    this.causes = causes;
  }

  /**
   * Converts this DomainError into a native JS Error with a stack trace.
   *
   * Call this only when you absolutely **HAVE TO** 'throw' a domain error (but
   * not in the core domain layer) or you want to log a full stack trace.
   *
   * For example, to get a stack trace, you can do
   * `const stackTrace = domainError.toException().stack`.
   */
  toException(): Error {
    const error = new Error(this.message);

    const className = this.constructor.name;
    // Safeguard against code minifiers messing up error logs by falling back
    // to the unique error code:
    error.name = className.length <= 2 ? this.code : className;

    Object.assign(error, {
      code: this.code,
      causes: this.causes,
    });

    // Clean up the stack trace so it starts where .toException() was called,
    // not where `error` was created:
    if (
      "captureStackTrace" in Error &&
      typeof Error.captureStackTrace === "function"
    ) {
      Error.captureStackTrace(error, this.toException);
    }

    return error;
  }
}
