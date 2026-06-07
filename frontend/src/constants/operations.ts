import { TaskStatus } from "../types";

export const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  [TaskStatus.PENDING]: "default",
  [TaskStatus.IN_PROGRESS]: "primary",
  [TaskStatus.COMPLETED]: "success",
};

export const TASK_BUTTON_TEXTS: Record<TaskStatus, string> = {
  [TaskStatus.PENDING]: "开始处理",
  [TaskStatus.IN_PROGRESS]: "标记完成",
  [TaskStatus.COMPLETED]: "重新处理",
};

export const STORAGE_KEYS = {
  TASK_STATE: "operations_task_state",
} as const;

export const LOG_MESSAGES = {
  TASK_STATUS_CHANGE: (key: string, from: TaskStatus, to: TaskStatus) =>
    `任务 ${key} 状态变更: ${from} -> ${to}`,
  STATE_LOADED: "任务状态已从本地存储加载",
  STATE_SAVED: "任务状态已保存到本地存储",
  STATE_CLEARED: "任务状态已清空",
} as const;

export const ERROR_MESSAGES = {
  STORAGE_READ_FAILED: "读取本地存储失败",
  STORAGE_WRITE_FAILED: "写入本地存储失败",
  INVALID_TASK_KEY: "无效的任务键值",
  INVALID_STATUS_TRANSITION: "无效的状态流转",
} as const;
