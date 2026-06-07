const LOG_PREFIX = "[OperationsTask]";

export const logger = {
  info: (message: string, ...args: unknown[]) => {
    console.info(`${LOG_PREFIX} ${message}`, ...args);
  },
  warn: (message: string, ...args: unknown[]) => {
    console.warn(`${LOG_PREFIX} ${message}`, ...args);
  },
  error: (message: string, ...args: unknown[]) => {
    console.error(`${LOG_PREFIX} ${message}`, ...args);
  },
};
