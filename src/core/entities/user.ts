import { DomainError } from "../shared/domain-error";
import {
  type EntityBaseProperties,
  Entity,
  EntityBuildError,
} from "../shared/entity";

export interface UserProps extends EntityBaseProperties {
  email: string;
  username: string;
  isActive: boolean;
  lastLogin?: Date;
}

export class User extends Entity<UserProps> {
  protected constructor(props: UserProps) {
    super(props);
  }

  public static make(props: UserProps): EntityBuildError | User {
    const causes: DomainError[] = [];

    if (!props.email.includes("@")) {
      causes.push(
        new DomainError("USER.INVALID_EMAIL", "User email must be valid"),
      );
    }

    if (props.username.length < 3) {
      causes.push(
        new DomainError(
          "USER.USERNAME_TOO_SHORT",
          "Username must be at least 3 characters",
        ),
      );
    }

    if (causes.length > 0) {
      return new EntityBuildError("User", causes);
    }

    return new User(props);
  }
}
