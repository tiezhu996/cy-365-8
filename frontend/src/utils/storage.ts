import { ERROR_MESSAGES, LOG_MESSAGES } from "../constants/operations";
import type { TaskState } from "../types";

export class StorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageError";
  }
}

export function safeGetItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    throw new StorageError(ERROR_MESSAGES.STORAGE_READ_FAILED);
  }
}

export function safeSetItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    throw new StorageError(ERROR_MESSAGES.STORAGE_WRITE_FAILED);
  }
}

export function loadTaskState(key: string): TaskState {
  try {
    const raw = safeGetItem(key);
    if (!raw) return {};
    const state = JSON.parse(raw) as TaskState;
    console.info(LOG_MESSAGES.STATE_LOADED);
    return state;
  } catch (error) {
    if (error instanceof StorageError) {
      console.warn(error.message);
    }
    return {};
  }
}

export function saveTaskState(key: string, state: TaskState): void {
  try {
    safeSetItem(key, JSON.stringify(state));
    console.info(LOG_MESSAGES.STATE_SAVED);
  } catch (error) {
    if (error instanceof StorageError) {
      console.warn(error.message);
    }
  }
}
