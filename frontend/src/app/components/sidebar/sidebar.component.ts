
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  route?: string;
  badge?: number;
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  @Output() menuItemClick = new EventEmitter<string>();
  
  activeMenuItem = 'dashboard';
  isCollapsed = false;

  menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/dashboard'
    },
    {
      id: 'students',
      label: 'Students',
      icon: 'users',
      route: '/students',
      badge: 234
    },
    {
      id: 'teachers',
      label: 'Teachers',
      icon: 'teacher',
      route: '/teachers'
    },
    {
      id: 'courses',
      label: 'Courses',
      icon: 'courses',
      route: '/courses'
    },
    {
      id: 'schedule',
      label: 'Schedule',
      icon: 'schedule',
      route: '/schedule'
    },
    {
      id: 'payments',
      label: 'Payments',
      icon: 'payments',
      route: '/payments',
      badge: 12
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: 'reports',
      route: '/reports'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'settings',
      route: '/settings'
    }
  ];

  onMenuItemClick(menuItem: MenuItem): void {
    this.activeMenuItem = menuItem.id;
    this.menuItemClick.emit(menuItem.id);
  }

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }
}
