import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, SidebarComponent, ReactiveFormsModule],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {
  private readonly authService = inject(AuthService);
  private readonly userService = inject(UserService);
  private readonly fb = inject(FormBuilder);

  readonly currentUser = this.authService.currentUser;

  showPasswordModal = false;
  passwordError = '';
  passwordSuccess = false;

  readonly passwordForm = this.fb.nonNullable.group(
    {
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    },
    {
      validators: (group) => {
        const form = group as FormGroup;
        const newPassword = form.controls['newPassword'].value;
        const confirmPassword = form.controls['confirmPassword'].value;
        return newPassword === confirmPassword ? null : { passwordMismatch: true };
      },
    }
  );

  getUserInitial(): string {
    const user = this.currentUser();
    return user ? user.charAt(0).toUpperCase() : '?';
  }

  openPasswordModal(): void {
    this.showPasswordModal = true;
    this.passwordError = '';
    this.passwordSuccess = false;
    this.passwordForm.reset({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  }

  closePasswordModal(): void {
    this.showPasswordModal = false;
    this.passwordError = '';
    this.passwordSuccess = false;
  }

  submitPasswordChange(): void {
    this.passwordError = '';
    this.passwordSuccess = false;

    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    const username = this.currentUser();
    if (!username) {
      return;
    }

    const { currentPassword, newPassword } = this.passwordForm.getRawValue();
    const success = this.userService.changeOwnPassword(username, currentPassword, newPassword);

    if (!success) {
      this.passwordError = 'Senha atual incorreta ou nova senha inválida.';
      return;
    }

    this.passwordSuccess = true;
    this.passwordForm.reset({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });

    setTimeout(() => this.closePasswordModal(), 1200);
  }
}
