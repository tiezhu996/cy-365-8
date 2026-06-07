import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEYS, LOG_MESSAGES } from "../constants/operations";
import { loadTaskState, saveTaskState } from "../utils/storage";
import { handleTaskError } from "../utils/errors";
import { logger } from "../utils/logger";
import { TaskStatus, type TaskState } from "../types";

export function useTaskState() {
  const [taskState, setTaskState] = useState<TaskState>(() =>
    loadTaskState(STORAGE_KEYS.TASK_STATE)
  );

  useEffect(() => {
    saveTaskState(STORAGE_KEYS.TASK_STATE, taskState);
  }, [taskState]);

  const getTaskStatus = useCallback(
    (key: string): TaskStatus => {
      return taskState[key]?.taskStatus ?? TaskStatus.PENDING;
    },
    [taskState]
  );

  const getNextStatus = useCallback((current: TaskStatus): TaskStatus => {
    switch (current) {
      case TaskStatus.PENDING:
        return TaskStatus.IN_PROGRESS;
      case TaskStatus.IN_PROGRESS:
        return TaskStatus.COMPLETED;
      case TaskStatus.COMPLETED:
        return TaskStatus.IN_PROGRESS;
      default:
        return TaskStatus.PENDING;
    }
  }, []);

  const transitionTask = useCallback(
    (key: string) => {
      try {
        if (!key) {
          throw new Error("无效的任务键值");
        }

        const currentStatus = getTaskStatus(key);
        const nextStatus = getNextStatus(currentStatus);

        logger.info(LOG_MESSAGES.TASK_STATUS_CHANGE(key, currentStatus, nextStatus));

        setTaskState((prev) => ({
          ...prev,
          [key]: {
            taskStatus: nextStatus,
            updatedAt: Date.now(),
          },
        }));

        return nextStatus;
      } catch (error) {
        handleTaskError(error);
        return null;
      }
    },
    [getTaskStatus, getNextStatus]
  );

  const isCompleted = useCallback(
    (key: string): boolean => {
      return getTaskStatus(key) === TaskStatus.COMPLETED;
    },
    [getTaskStatus]
  );

  const getTaskUpdatedAt = useCallback(
    (key: string): number | undefined => {
      return taskState[key]?.updatedAt;
    },
    [taskState]
  );

  return {
    taskState,
    getTaskStatus,
    transitionTask,
    isCompleted,
    getTaskUpdatedAt,
  };
}
