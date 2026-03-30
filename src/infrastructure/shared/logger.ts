import type { ILogger } from "../../core/use-cases/shared/ILogger";

export class ConsoleLogger implements ILogger {
  log(message?: unknown, ...optionalParams: unknown[]): void {
    console.log(message, ...optionalParams);
  }
}
