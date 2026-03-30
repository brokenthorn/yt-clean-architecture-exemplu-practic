/**
 * Entity identifier, used by entities, whose equality is based on their unique
 * IDs.
 */
export class EntityId {
  // The type is `${string}-${string}-${string}-${string}-${string}`.
  //
  // But regardless, we need a distinct entity ID type, and while we could use
  // our own like the one below, we can also use a third party type such as
  // UUIDv7 type exported by a uuidv7 external library, if that is to be the
  // global unique ID type we would use for all domain entities.
  //
  // Here we use the node.js built-in UUIDv4 type
  public readonly value: ReturnType<typeof crypto.randomUUID>;

  constructor(
    value: ReturnType<typeof crypto.randomUUID> | undefined = undefined,
  ) {
    this.value = value ?? crypto.randomUUID();
  }

  /** Equality check. */
  public static Eq(left: EntityId, right: EntityId): boolean {
    return (
      !!right &&
      (left.value === right.value ||
        // unlikely edge case, but just in case, and using || means this
        // doesn't allocate unnecessarily:
        left.value.toLowerCase() === right.value.toLowerCase())
    );
  }

  /** Equality check. */
  public eq(right: EntityId): boolean {
    return EntityId.Eq(this, right);
  }
}
