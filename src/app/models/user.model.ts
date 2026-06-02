export interface AppUser {
  id: string;
  username: string;
  password: string;
  blocked: boolean;
  isAdmin: boolean;
}

export type UserFormValue = Pick<AppUser, 'username' | 'password'>;

export const ADMIN_USERNAME = 'admin';
