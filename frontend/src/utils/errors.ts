import { ERROR_MESSAGES } from "../constants/operations";

export class TaskError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TaskError";
  }
}

export class InvalidTaskKeyError extends TaskError {
  constructor(key: string) {
    super(`${ERROR_MESSAGES.INVALID_TASK_KEY}: ${key}`);
    this.name = "InvalidTaskKeyError";
  }
}

export class InvalidStatusTransitionError extends TaskError {
  constructor(from: string, to: string) {
    super(`${ERROR_MESSAGES.INVALID_STATUS_TRANSITION}: ${from} -> ${to}`);
    this.name = "InvalidStatusTransitionError";
  }
}

export function handleTaskError(error: unknown): void {
  if (error instanceof TaskError) {
    console.warn(error.message);
  } else {
    console.error("任务处理发生未知错误:", error);
  }
}
