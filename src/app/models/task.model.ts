export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  responsibleContactId: string;
  status: TaskStatus;
}

export type TaskFormValue = Omit<Task, 'id'>;

export const TASK_STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'To Do' },
  { value: 'doing', label: 'Fazendo' },
  { value: 'done', label: 'Concluído' },
];

export function getTaskStatusLabel(status: TaskStatus): string {
  return TASK_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;
}
