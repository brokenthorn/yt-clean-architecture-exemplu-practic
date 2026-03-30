import {
  CreateUserUseCase,
  CreateUserError,
} from "../../core/use-cases/user-management/create-user/create-user";
import type { CreateUserRequest } from "../../core/use-cases/user-management/create-user/create-user-request";
import type { ILogger } from "../../core/use-cases/shared/ILogger";
import { UserPresenter } from "./UserPresenter";

export class UserController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly logger: ILogger,
  ) {}

  handleCreateUser(body: CreateUserRequest): { status: number; body: unknown } {
    const result = this.createUser.create(body);
    if (result instanceof CreateUserError) {
      this.logger.log(
        `[UserController] createUser failed: ${JSON.stringify({ message: result.message, code: result.code, causes: result.causes })}`,
      );
      return {
        status: 422,
        body: { error: result.message, code: result.code },
      };
    }
    const response = UserPresenter.toCreateUserResponse(result);
    this.logger.log(
      `[UserController] createUser succeeded: ${JSON.stringify(response)}`,
    );
    return { status: 201, body: response };
  }
}
