export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  status: string;
  metric: string;
}

export interface KpiItem {
  label: string;
  value: string;
  trend: string;
  tone: string;
}

export enum TaskStatus {
  PENDING = "待处理",
  IN_PROGRESS = "进行中",
  COMPLETED = "已完成",
}

export interface OperationRecord {
  key: string;
  name: string;
  owner: string;
  status: string;
  metric: string;
  priority: string;
  taskStatus?: TaskStatus;
  updatedAt?: number;
}

export interface TaskState {
  [key: string]: {
    taskStatus: TaskStatus;
    updatedAt: number;
  };
}

export interface OverviewResponse {
  appName: string;
  appCode: string;
  description: string;
  features: FeatureItem[];
  kpis: KpiItem[];
  records: OperationRecord[];
}
