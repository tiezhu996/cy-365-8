import { Button, Chip, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { TASK_BUTTON_TEXTS, TASK_STATUS_COLORS } from "../constants/operations";
import { TaskStatus, type OperationRecord } from "../types";

interface OperationsTableProps {
  records: OperationRecord[];
  getTaskStatus?: (key: string) => TaskStatus;
  onProcess?: (key: string) => void;
}

export function OperationsTable({
  records,
  getTaskStatus,
  onProcess,
}: OperationsTableProps) {
  const handleProcess = (key: string) => {
    onProcess?.(key);
  };

  return (
    <Table size="small" aria-label="运营任务">
      <TableHead>
        <TableRow>
          <TableCell>模块</TableCell>
          <TableCell>负责人</TableCell>
          <TableCell>状态</TableCell>
          <TableCell>指标</TableCell>
          <TableCell>处理进度</TableCell>
          <TableCell>操作</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {records.map((record) => {
          const taskStatus = getTaskStatus?.(record.key) ?? TaskStatus.PENDING;
          const buttonText = TASK_BUTTON_TEXTS[taskStatus];
          const chipColor = TASK_STATUS_COLORS[taskStatus] as
            | "default"
            | "primary"
            | "success"
            | "warning"
            | "error"
            | "info"
            | "secondary";
          return (
            <TableRow key={record.key}>
              <TableCell>{record.name}</TableCell>
              <TableCell>{record.owner}</TableCell>
              <TableCell><Chip size="small" label={record.status} /></TableCell>
              <TableCell>{record.metric}</TableCell>
              <TableCell>
                <Chip size="small" label={taskStatus} color={chipColor} />
              </TableCell>
              <TableCell>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => handleProcess(record.key)}
                >
                  {buttonText}
                </Button>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
