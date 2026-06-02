import { Component, inject } from '@angular/core';

import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskKanbanViewComponent } from '../../components/task-kanban-view/task-kanban-view.component';
import { TaskListViewComponent } from '../../components/task-list-view/task-list-view.component';
import { Task, TaskFormValue, TaskStatus } from '../../models/task.model';
import { ContactService } from '../../services/contact.service';
import { TaskService } from '../../services/task.service';

type TaskViewMode = 'list' | 'kanban';

@Component({
  selector: 'app-tasks-page',
  imports: [TaskFormComponent, TaskListViewComponent, TaskKanbanViewComponent],
  templateUrl: './tasks.page.html',
  styleUrl: './tasks.page.scss',
})
export class TasksPage {
  private readonly taskService = inject(TaskService);
  private readonly contactService = inject(ContactService);

  readonly tasks = this.taskService.tasks;
  readonly contacts = this.contactService.contacts;

  editingTask: Task | null = null;
  viewMode: TaskViewMode = 'list';

  onSave(taskData: TaskFormValue): void {
    if (this.editingTask) {
      this.taskService.update({ ...this.editingTask, ...taskData });
      this.editingTask = null;
      return;
    }

    this.taskService.add(taskData);
  }

  onEdit(task: Task): void {
    this.editingTask = task;
  }

  onCancelEdit(): void {
    this.editingTask = null;
  }

  onRemove(id: string): void {
    if (this.editingTask?.id === id) {
      this.editingTask = null;
    }

    if (confirm('Deseja excluir esta tarefa?')) {
      this.taskService.delete(id);
    }
  }

  onStatusChange(event: { id: string; status: TaskStatus }): void {
    this.taskService.updateStatus(event.id, event.status);
  }

  setViewMode(mode: TaskViewMode): void {
    this.viewMode = mode;
  }
}
