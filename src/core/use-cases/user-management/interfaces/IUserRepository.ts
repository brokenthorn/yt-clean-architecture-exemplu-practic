import type { User } from "../../../entities/user";
import { DomainError } from "../../../shared/domain-error";
import type { EntityId } from "../../../shared/entity-id";

export class RepositoryError extends DomainError {
  constructor(valueObjectName: string, causes: DomainError[]) {
    super(
      "REPOSITORY.ERROR",
      `\`${valueObjectName}\` Repository encountered an error`,
      causes,
    );
  }
}

export interface IUserRepository {
  findUserById(id: EntityId): User | null;

  save(user: User): User | RepositoryError;

  delete(user: User): null | RepositoryError;
  deleteById(id: EntityId): null | RepositoryError;
}
