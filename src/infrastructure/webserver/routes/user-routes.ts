import { Router } from "express";
import { MongoUserRepository } from "../../../adapters/users/MongoUserRepository";
import { CreateUserUseCase } from "../../../core/use-cases/user-management/create-user/create-user";
import { UserController } from "../../../adapters/users/UserController";

export function makeUserRouter(
  _repo: MongoUserRepository,
  _useCase: CreateUserUseCase,
  controller: UserController,
): Router {
  const router = Router();
  router.post("/users", (req, res) => {
    const result = controller.handleCreateUser(req.body);
    res.status(result.status).json(result.body);
  });
  return router;
}
