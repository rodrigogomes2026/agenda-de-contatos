import { Injectable, signal } from '@angular/core';

import { Task, TaskFormValue, TaskStatus } from '../models/task.model';

const STORAGE_KEY = 'agenda-tarefas';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly tasksSignal = signal<Task[]>(this.loadFromStorage());

  readonly tasks = this.tasksSignal.asReadonly();

  add(task: TaskFormValue): void {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
    };

    this.tasksSignal.update((tasks) => [...tasks, newTask]);
    this.persist();
  }

  update(task: Task): void {
    this.tasksSignal.update((tasks) => tasks.map((item) => (item.id === task.id ? task : item)));
    this.persist();
  }

  updateStatus(id: string, status: TaskStatus): void {
    this.tasksSignal.update((tasks) =>
      tasks.map((item) => (item.id === id ? { ...item, status } : item))
    );
    this.persist();
  }

  delete(id: string): void {
    this.tasksSignal.update((tasks) => tasks.filter((item) => item.id !== id));
    this.persist();
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasksSignal()));
  }

  private loadFromStorage(): Task[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }

      const parsed = JSON.parse(raw) as Task[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
