import { Routes } from '@angular/router';

import { ContactsPage } from './pages/contacts/contacts.page';
import { HomePage } from './pages/home/home.page';
import { TasksPage } from './pages/tasks/tasks.page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePage },
  { path: 'contatos', component: ContactsPage },
  { path: 'tarefas', component: TasksPage },
];
