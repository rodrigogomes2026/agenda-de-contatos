import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppUser } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  imports: [FormsModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent {
  @Input({ required: true }) users: AppUser[] = [];
  @Output() changePassword = new EventEmitter<{ id: string; password: string }>();
  @Output() toggleBlock = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();

  editingPasswordUserId: string | null = null;
  newPassword = '';

  startPasswordEdit(user: AppUser): void {
    this.editingPasswordUserId = user.id;
    this.newPassword = '';
  }

  cancelPasswordEdit(): void {
    this.editingPasswordUserId = null;
    this.newPassword = '';
  }

  submitPasswordChange(userId: string): void {
    if (this.newPassword.trim().length < 6) {
      return;
    }

    this.changePassword.emit({ id: userId, password: this.newPassword });
    this.cancelPasswordEdit();
  }
}
