import express, { type Router } from "express";

export function makeApp(userRouter: Router) {
  const app = express();
  app.use(express.json());
  app.use("/api", userRouter);
  return app;
}
