import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Contact } from '../../models/contact.model';
import {
  getTaskStatusLabel,
  TASK_STATUS_OPTIONS,
  Task,
  TaskStatus,
} from '../../models/task.model';

@Component({
  selector: 'app-task-list-view',
  imports: [DatePipe, FormsModule],
  templateUrl: './task-list-view.component.html',
  styleUrl: './task-list-view.component.scss',
})
export class TaskListViewComponent {
  @Input({ required: true }) tasks: Task[] = [];
  @Input({ required: true }) contacts: Contact[] = [];
  @Input() editingTaskId: string | null = null;
  @Output() edit = new EventEmitter<Task>();
  @Output() remove = new EventEmitter<string>();
  @Output() statusChange = new EventEmitter<{ id: string; status: TaskStatus }>();

  readonly statusOptions = TASK_STATUS_OPTIONS;

  getContactName(contactId: string): string {
    return this.contacts.find((contact) => contact.id === contactId)?.name ?? 'Contato removido';
  }

  getStatusLabel(status: TaskStatus): string {
    return getTaskStatusLabel(status);
  }

  onStatusChange(taskId: string, status: TaskStatus): void {
    const task = this.tasks.find((item) => item.id === taskId);
    if (task && task.status !== status) {
      this.statusChange.emit({ id: taskId, status });
    }
  }
}
