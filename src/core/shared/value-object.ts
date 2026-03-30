import { DomainError } from "./domain-error";

/** Domain error for failures to construct value objects. */
export class ValueObjectBuildError extends DomainError {
  constructor(valueObjectName: string, causes: DomainError[]) {
    super(
      "VALUE_OBJECT.CONSTRUCTOR",
      `Failed to build value object \`${valueObjectName}\``,
      causes,
    );
  }
}

/** Constrains value object properties to objects with string-based properties. */
interface ValueObjectProperties {
  [prop: string]: any;
}

/**
 * ValueObjects are objects that represents a simple entity whose equality is
 * not based on identity but determined through their structrual property.
 *
 * Extend this to get the equality behavior for "free".
 */
export abstract class ValueObject<TProps extends ValueObjectProperties> {
  public readonly props: Readonly<TProps>;

  protected constructor(props: TProps) {
    this.props = Object.freeze({ ...props });
  }

  public eq(other?: ValueObject<TProps>): boolean {
    // guard clause pattern
    if (!other || !other.props) {
      return false;
    }
    // simplest way to perform value-based equality checking in JS:
    return JSON.stringify(this.props) === JSON.stringify(other.props);
  }
}
