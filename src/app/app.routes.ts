import { Routes } from '@angular/router';

import { authGuard, loginGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { ContactsPage } from './pages/contacts/contacts.page';
import { DashboardPage } from './pages/dashboard/dashboard.page';
import { HomePage } from './pages/home/home.page';
import { LoginPage } from './pages/login/login.page';
import { TasksPage } from './pages/tasks/tasks.page';
import { UsersPage } from './pages/users/users.page';

export const routes: Routes = [
  { path: 'login', component: LoginPage, canActivate: [loginGuard] },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomePage },
      { path: 'dashboard', component: DashboardPage },
      { path: 'contatos', component: ContactsPage },
      { path: 'tarefas', component: TasksPage },
      { path: 'usuarios', component: UsersPage, canActivate: [adminGuard] },
    ],
  },
  { path: '**', redirectTo: 'home' },
];
