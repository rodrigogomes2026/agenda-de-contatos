import { Injectable, signal } from '@angular/core';

import { ADMIN_USERNAME, AppUser, UserFormValue } from '../models/user.model';

const STORAGE_KEY = 'agenda-usuarios';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly usersSignal = signal<AppUser[]>(this.loadFromStorage());

  readonly users = this.usersSignal.asReadonly();

  add(user: UserFormValue): boolean {
    const username = user.username.trim().toLowerCase();

    if (!username || this.usernameExists(username)) {
      return false;
    }

    const newUser: AppUser = {
      id: crypto.randomUUID(),
      username,
      password: user.password,
      blocked: false,
      isAdmin: false,
    };

    this.usersSignal.update((users) => [...users, newUser]);
    this.persist();
    return true;
  }

  updatePassword(id: string, password: string): boolean {
    if (!password.trim()) {
      return false;
    }

    this.usersSignal.update((users) =>
      users.map((user) => (user.id === id ? { ...user, password } : user))
    );
    this.persist();
    return true;
  }

  changeOwnPassword(username: string, currentPassword: string, newPassword: string): boolean {
    const user = this.getByUsername(username);

    if (!user || user.password !== currentPassword || newPassword.trim().length < 6) {
      return false;
    }

    return this.updatePassword(user.id, newPassword);
  }

  setBlocked(id: string, blocked: boolean): boolean {
    const user = this.getById(id);
    if (!user || user.isAdmin) {
      return false;
    }

    this.usersSignal.update((users) =>
      users.map((item) => (item.id === id ? { ...item, blocked } : item))
    );
    this.persist();
    return true;
  }

  delete(id: string): boolean {
    const user = this.getById(id);
    if (!user || user.isAdmin) {
      return false;
    }

    this.usersSignal.update((users) => users.filter((item) => item.id !== id));
    this.persist();
    return true;
  }

  validateLogin(username: string, password: string): AppUser | null {
    const user = this.getByUsername(username.trim().toLowerCase());

    if (!user || user.blocked || user.password !== password) {
      return null;
    }

    return user;
  }

  getByUsername(username: string): AppUser | undefined {
    return this.usersSignal().find((user) => user.username === username.trim().toLowerCase());
  }

  isAdminUser(username: string): boolean {
    return this.getByUsername(username)?.isAdmin ?? false;
  }

  isActiveUser(username: string): boolean {
    const user = this.getByUsername(username);
    return !!user && !user.blocked;
  }

  private getById(id: string): AppUser | undefined {
    return this.usersSignal().find((user) => user.id === id);
  }

  private usernameExists(username: string): boolean {
    return this.usersSignal().some((user) => user.username === username);
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.usersSignal()));
  }

  private loadFromStorage(): AppUser[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [this.createDefaultAdmin()];
      }

      const parsed = JSON.parse(raw) as AppUser[];
      const users = Array.isArray(parsed) ? parsed : [];

      if (!users.some((user) => user.username === ADMIN_USERNAME)) {
        return [this.createDefaultAdmin(), ...users];
      }

      return users;
    } catch {
      return [this.createDefaultAdmin()];
    }
  }

  private createDefaultAdmin(): AppUser {
    return {
      id: crypto.randomUUID(),
      username: ADMIN_USERNAME,
      password: '123456',
      blocked: false,
      isAdmin: true,
    };
  }
}
