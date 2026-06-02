import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { MenuItem } from '../../models/menu-item.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  private readonly baseMenuItems: MenuItem[] = [
    { label: 'Home', icon: 'home', route: '/home' },
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Contatos', icon: 'contacts', route: '/contatos' },
    { label: 'Tarefas', icon: 'task_alt', route: '/tarefas' },
  ];

  readonly currentUser = this.authService.currentUser;
  readonly isAdmin = this.authService.isAdmin;

  get visibleMenuItems(): MenuItem[] {
    const items = [...this.baseMenuItems];

    if (this.isAdmin()) {
      items.push({ label: 'Usuários', icon: 'manage_accounts', route: '/usuarios' });
    }

    return items;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
