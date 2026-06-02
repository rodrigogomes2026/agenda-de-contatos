import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Contact } from '../../models/contact.model';
import { Task, TASK_STATUS_OPTIONS, TaskFormValue, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
})
export class TaskFormComponent implements OnChanges {
  @Input() editingTask: Task | null = null;
  @Input({ required: true }) contacts: Contact[] = [];
  @Output() save = new EventEmitter<TaskFormValue>();
  @Output() cancelEdit = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);

  readonly statusOptions = TASK_STATUS_OPTIONS;

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    description: ['', [Validators.required, Validators.minLength(3)]],
    deadline: ['', Validators.required],
    responsibleContactId: ['', Validators.required],
    status: ['todo' as TaskStatus, Validators.required],
  });

  get isEditing(): boolean {
    return this.editingTask !== null;
  }

  get hasContacts(): boolean {
    return this.contacts.length > 0;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editingTask']) {
      if (this.editingTask) {
        this.form.setValue({
          title: this.editingTask.title,
          description: this.editingTask.description,
          deadline: this.editingTask.deadline,
          responsibleContactId: this.editingTask.responsibleContactId,
          status: this.editingTask.status,
        });
      } else {
        this.resetForm();
      }
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.save.emit(this.form.getRawValue());
    if (!this.isEditing) {
      this.resetForm();
    }
  }

  onCancel(): void {
    this.cancelEdit.emit();
    this.resetForm();
  }

  private resetForm(): void {
    this.form.reset({
      title: '',
      description: '',
      deadline: '',
      responsibleContactId: '',
      status: 'todo',
    });
  }
}
