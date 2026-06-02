import { Component, inject } from '@angular/core';

import { UserFormComponent } from '../../components/user-form/user-form.component';
import { UserListComponent } from '../../components/user-list/user-list.component';
import { UserFormValue } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users-page',
  imports: [UserFormComponent, UserListComponent],
  templateUrl: './users.page.html',
  styleUrl: './users.page.scss',
})
export class UsersPage {
  private readonly userService = inject(UserService);

  readonly users = this.userService.users;
  formError = '';

  onAddUser(userData: UserFormValue): void {
    this.formError = '';
    const success = this.userService.add(userData);

    if (!success) {
      this.formError = 'Este usuário já está cadastrado.';
    }
  }

  onChangePassword(event: { id: string; password: string }): void {
    this.userService.updatePassword(event.id, event.password);
  }

  onToggleBlock(id: string): void {
    const user = this.users().find((item) => item.id === id);
    if (!user) {
      return;
    }

    this.userService.setBlocked(id, !user.blocked);
  }

  onRemove(id: string): void {
    const user = this.users().find((item) => item.id === id);

    if (user?.isAdmin) {
      return;
    }

    if (confirm(`Deseja excluir o usuário "${user?.username}"?`)) {
      this.userService.delete(id);
    }
  }
}
