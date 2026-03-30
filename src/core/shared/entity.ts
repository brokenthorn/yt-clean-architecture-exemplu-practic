import { DomainError } from "./domain-error";
import { EntityId } from "./entity-id";

export interface EntityBaseProperties {
  // All entities must have IDs. Since ours are all based on randomly generated
  // UUIDs, we can make domain modeling easier by not making this optional or
  // nullable here and generating it in the persistence layer.
  id: EntityId;
  [prop: string]: any;
}

export class EntityBuildError extends DomainError {
  constructor(
    entityName: string,
    causes: DomainError[] | undefined = undefined,
  ) {
    super(
      "ENTITY.BUILD_ERROR",
      `Failed to build entity \`${entityName}\``,
      causes,
    );
  }
}

/** Entities are object that encapsulates corporation business rules. */
export abstract class Entity<TProps extends EntityBaseProperties> {
  public readonly id: EntityId;
  public readonly props: Readonly<TProps>;

  protected constructor(props: TProps) {
    this.id = props.id;
    this.props = Object.freeze({ ...props });
  }

  /** Type assertion. */
  public static isEntity(obj: unknown): obj is Entity<any> {
    return obj instanceof Entity;
  }

  /**
   * Equality check.
   *
   * Two entities are the same if they have the same reference, or if they have
   * the same ID.
   */
  public eq(other?: Entity<TProps>): boolean {
    if (!other || !Entity.isEntity(other)) return false;
    if (this === other) return true;
    return this.id.eq(other.id);
  }
}
