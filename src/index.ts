import { mongoClient } from "./infrastructure/db/mongodb-client";
import { MongoUserRepository } from "./adapters/users/MongoUserRepository";
import { CreateUserUseCase } from "./core/use-cases/user-management/create-user/create-user";
import { UserController } from "./adapters/users/UserController";
import { ConsoleLogger } from "./infrastructure/shared/logger";
import { makeUserRouter } from "./infrastructure/webserver/routes/user-routes";
import { makeApp } from "./infrastructure/webserver/express-app";

// index.ts is the composition root for the application, this is where
// everything is constructured, configured and wired up:
const logger = new ConsoleLogger();
const repo = new MongoUserRepository(mongoClient);
const useCase = new CreateUserUseCase(repo);
const controller = new UserController(useCase, logger);

const userRouter = makeUserRouter(repo, useCase, controller);
const app = makeApp(userRouter);

const PORT = process.env["PORT"] ?? 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
