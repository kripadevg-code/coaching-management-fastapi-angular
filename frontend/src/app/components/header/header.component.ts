import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Output() sidebarToggle = new EventEmitter<void>();
  @Output() themeChange = new EventEmitter<string>();

  searchQuery = '';
  notifications = [
    { id: 1, message: 'New student enrolled', time: '2 mins ago', type: 'success' },
    { id: 2, message: 'Payment received', time: '15 mins ago', type: 'info' },
    { id: 3, message: 'Class schedule updated', time: '1 hour ago', type: 'warning' }
  ];

  showNotifications = false;
  showUserMenu = false;
  showThemeSelector = false;

  constructor(public themeService: ThemeService) {}

  onSidebarToggle(): void {
    this.sidebarToggle.emit();
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      console.log('Searching for:', this.searchQuery);
      // Implement search functionality
    }
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    this.showUserMenu = false;
    this.showThemeSelector = false;
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
    this.showNotifications = false;
    this.showThemeSelector = false;
  }

  toggleThemeSelector(): void {
    this.showThemeSelector = !this.showThemeSelector;
    this.showNotifications = false;
    this.showUserMenu = false;
  }

  changeTheme(themeName: string): void {
    this.themeService.setTheme(themeName);
    this.showThemeSelector = false;
    this.themeChange.emit(themeName);
  }

  getAvailableThemes(): any {
    return this.themeService.getAvailableThemes();
  }

  getAvailableThemesArray(): Array<{key: string, name: string, primaryColor: string, successColor: string, warningColor: string}> {
    const themes = this.themeService.getAvailableThemes();
    return Object.keys(themes).map(key => ({
      key: key,
      name: themes[key].name,
      primaryColor: themes[key].properties['--primary-color'],
      successColor: themes[key].properties['--success-color'],
      warningColor: themes[key].properties['--warning-color']
    }));
  }

  getCurrentTheme(): string {
    return this.themeService.getCurrentTheme();
  }

  markNotificationAsRead(notificationId: number): void {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
  }
}