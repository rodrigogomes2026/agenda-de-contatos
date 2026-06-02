import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MenuItem } from '../../models/menu-item.model';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly menuItems: MenuItem[] = [
    { label: 'Home', icon: 'home', route: '/home' },
    { label: 'Contatos', icon: 'contacts', route: '/contatos' },
    { label: 'Tarefas', icon: 'task_alt', route: '/tarefas' },
  ];
}
