import { Injectable, computed, inject, signal } from '@angular/core';

import { UserService } from './user.service';

const SESSION_KEY = 'agenda-auth-user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userService = inject(UserService);

  private readonly authenticatedSignal = signal(this.hasValidSession());

  readonly isAuthenticated = this.authenticatedSignal.asReadonly();
  readonly currentUser = signal<string | null>(this.getStoredUser());
  readonly isAdmin = computed(() => {
    const username = this.currentUser();
    return username ? this.userService.isAdminUser(username) : false;
  });

  login(username: string, password: string): boolean {
    const user = this.userService.validateLogin(username, password);

    if (!user) {
      return false;
    }

    sessionStorage.setItem(SESSION_KEY, user.username);
    this.authenticatedSignal.set(true);
    this.currentUser.set(user.username);
    return true;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.authenticatedSignal.set(false);
    this.currentUser.set(null);
  }

  refreshSession(): void {
    const isValid = this.hasValidSession();
    this.authenticatedSignal.set(isValid);

    if (!isValid) {
      sessionStorage.removeItem(SESSION_KEY);
      this.currentUser.set(null);
    }
  }

  private hasValidSession(): boolean {
    const username = this.getStoredUser();
    return username ? this.userService.isActiveUser(username) : false;
  }

  private getStoredUser(): string | null {
    const username = sessionStorage.getItem(SESSION_KEY);
    return username && this.userService.isActiveUser(username) ? username : null;
  }
}
