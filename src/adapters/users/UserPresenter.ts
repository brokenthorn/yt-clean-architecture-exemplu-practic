import { User } from "../../core/entities/user";
import type { CreateUserResponse } from "../../core/use-cases/user-management/create-user/create-user-reponse";

export class UserPresenter {
  static toCreateUserResponse(user: User): CreateUserResponse {
    return {
      id: user.props.id.value,
      email: user.props.email,
      username: user.props.username,
      isActive: user.props.isActive,
    };
  }
}
