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

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent implements OnChanges {
  @Input() editingContact: Contact | null = null;
  @Output() save = new EventEmitter<Omit<Contact, 'id'>>();
  @Output() cancelEdit = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s()+-]{8,20}$/)]],
    email: ['', [Validators.required, Validators.email]],
  });

  get isEditing(): boolean {
    return this.editingContact !== null;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editingContact']) {
      if (this.editingContact) {
        this.form.setValue({
          name: this.editingContact.name,
          phone: this.editingContact.phone,
          email: this.editingContact.email,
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
    this.resetForm();
  }

  onCancel(): void {
    this.cancelEdit.emit();
    this.resetForm();
  }

  private resetForm(): void {
    this.form.reset({ name: '', phone: '', email: '' });
  }
}
