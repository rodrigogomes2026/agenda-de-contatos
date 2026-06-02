import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Contact } from '../../models/contact.model';
import { TASK_STATUS_OPTIONS, Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-kanban-view',
  imports: [DatePipe, FormsModule],
  templateUrl: './task-kanban-view.component.html',
  styleUrl: './task-kanban-view.component.scss',
})
export class TaskKanbanViewComponent {
  @Input({ required: true }) tasks: Task[] = [];
  @Input({ required: true }) contacts: Contact[] = [];
  @Input() editingTaskId: string | null = null;
  @Output() edit = new EventEmitter<Task>();
  @Output() statusChange = new EventEmitter<{ id: string; status: TaskStatus }>();

  readonly columns = TASK_STATUS_OPTIONS;

  draggingTaskId: string | null = null;
  dragOverColumn: TaskStatus | null = null;

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasks.filter((task) => task.status === status);
  }

  getContactName(contactId: string): string {
    return this.contacts.find((contact) => contact.id === contactId)?.name ?? 'Contato removido';
  }

  onDragStart(event: DragEvent, task: Task): void {
    event.dataTransfer?.setData('text/plain', task.id);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
    }
    this.draggingTaskId = task.id;
  }

  onDragEnd(): void {
    this.draggingTaskId = null;
    this.dragOverColumn = null;
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'move';
    }
  }

  onDragEnter(status: TaskStatus): void {
    this.dragOverColumn = status;
  }

  onDragLeave(event: DragEvent, status: TaskStatus): void {
    const relatedTarget = event.relatedTarget as Node | null;
    const currentTarget = event.currentTarget as HTMLElement;

    if (relatedTarget && currentTarget.contains(relatedTarget)) {
      return;
    }

    if (this.dragOverColumn === status) {
      this.dragOverColumn = null;
    }
  }

  onDrop(event: DragEvent, status: TaskStatus): void {
    event.preventDefault();

    const taskId = event.dataTransfer?.getData('text/plain');
    if (!taskId) {
      this.onDragEnd();
      return;
    }

    const task = this.tasks.find((item) => item.id === taskId);
    if (task && task.status !== status) {
      this.statusChange.emit({ id: taskId, status });
    }

    this.onDragEnd();
  }

  onStatusChange(taskId: string, status: TaskStatus): void {
    const task = this.tasks.find((item) => item.id === taskId);
    if (task && task.status !== status) {
      this.statusChange.emit({ id: taskId, status });
    }
  }
}
