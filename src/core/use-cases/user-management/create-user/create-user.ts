import { User, type UserProps } from "../../../entities/user";
import { DomainError } from "../../../shared/domain-error";
import { EntityId } from "../../../shared/entity-id";
import type { IUserRepository } from "../interfaces/IUserRepository";

export class CreateUserError extends DomainError {
  constructor(
    userDetails: { username: string; email: string },
    causes: DomainError[] | null = null,
  ) {
    super(
      "UseCases.CreateUser.Error",
      `Failed to create user \`${JSON.stringify(userDetails)}\``,
      causes,
    );
  }
}

export type CreateUserProps = Pick<UserProps, "email" | "username">;

export class CreateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  public create(props: CreateUserProps): CreateUserError | User {
    // create a new user by orchestrating domain entities:
    const result_UserOrBuildError = User.make({
      email: props.email,
      username: props.username,
      isActive: false, // user needs to follow activation email first
      id: new EntityId(),
    });

    // check the result for EBR errors:
    if (!(result_UserOrBuildError instanceof User)) {
      const errorCause = result_UserOrBuildError;
      return new CreateUserError(
        { username: props.username, email: props.email },
        [errorCause],
      );
    }

    // attempt to persist/save the new user:
    const unsavedUser = result_UserOrBuildError;
    const result_UserOrError = this.userRepository.save(unsavedUser);

    // check the result for ABR errors (this layer):
    if (!(result_UserOrError instanceof User)) {
      const errorCause = result_UserOrError;
      return new CreateUserError(
        { username: props.username, email: props.email },
        [errorCause],
      );
    }

    // return the user as was saved:
    const user = result_UserOrError;
    return user;
  }
}
