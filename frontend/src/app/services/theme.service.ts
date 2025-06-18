import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Theme {
  name: string;
  properties: {
    [key: string]: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentTheme = new BehaviorSubject<string>('light');
  public currentTheme$ = this.currentTheme.asObservable();

  private themes: { [key: string]: Theme } = {
    light: {
      name: 'Light',
      properties: {
        '--primary-color': '#3b82f6',
        '--secondary-color': '#64748b',
        '--success-color': '#10b981',
        '--warning-color': '#f59e0b',
        '--danger-color': '#ef4444',
        '--info-color': '#06b6d4',
        '--bg-primary': '#ffffff',
        '--bg-secondary': '#f8fafc',
        '--bg-tertiary': '#f1f5f9',
        '--text-primary': '#1e293b',
        '--text-secondary': '#64748b',
        '--text-muted': '#94a3b8',
        '--border-color': '#e2e8f0',
        '--sidebar-bg': '#1e293b',
        '--sidebar-text': '#cbd5e1',
        '--sidebar-active': '#3b82f6',
        '--card-shadow': '0 1px 3px rgba(0, 0, 0, 0.1)',
        '--hover-shadow': '0 4px 12px rgba(0, 0, 0, 0.15)'
      }
    },
    dark: {
      name: 'Dark',
      properties: {
        '--primary-color': '#60a5fa',
        '--secondary-color': '#94a3b8',
        '--success-color': '#34d399',
        '--warning-color': '#fbbf24',
        '--danger-color': '#f87171',
        '--info-color': '#22d3ee',
        '--bg-primary': '#0f172a',
        '--bg-secondary': '#1e293b',
        '--bg-tertiary': '#334155',
        '--text-primary': '#f1f5f9',
        '--text-secondary': '#cbd5e1',
        '--text-muted': '#94a3b8',
        '--border-color': '#334155',
        '--sidebar-bg': '#020617',
        '--sidebar-text': '#94a3b8',
        '--sidebar-active': '#60a5fa',
        '--card-shadow': '0 1px 3px rgba(0, 0, 0, 0.3)',
        '--hover-shadow': '0 4px 12px rgba(0, 0, 0, 0.4)'
      }
    },
    blue: {
      name: 'Blue Ocean',
      properties: {
        '--primary-color': '#0ea5e9',
        '--secondary-color': '#475569',
        '--success-color': '#059669',
        '--warning-color': '#d97706',
        '--danger-color': '#dc2626',
        '--info-color': '#0891b2',
        '--bg-primary': '#f0f9ff',
        '--bg-secondary': '#e0f2fe',
        '--bg-tertiary': '#bae6fd',
        '--text-primary': '#0c4a6e',
        '--text-secondary': '#0369a1',
        '--text-muted': '#0284c7',
        '--border-color': '#7dd3fc',
        '--sidebar-bg': '#0c4a6e',
        '--sidebar-text': '#bae6fd',
        '--sidebar-active': '#0ea5e9',
        '--card-shadow': '0 1px 3px rgba(14, 165, 233, 0.1)',
        '--hover-shadow': '0 4px 12px rgba(14, 165, 233, 0.15)'
      }
    }
  };

  constructor() {
    this.loadTheme();
  }

  setTheme(themeName: string): void {
    if (this.themes[themeName]) {
      this.currentTheme.next(themeName);
      this.applyTheme(this.themes[themeName]);
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('selectedTheme', themeName);
      }
    }
  }

  private applyTheme(theme: Theme): void {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      Object.keys(theme.properties).forEach(property => {
        root.style.setProperty(property, theme.properties[property]);
      });
    }
  }

  private loadTheme(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedTheme = localStorage.getItem('selectedTheme') || 'light';
      this.setTheme(savedTheme);
    } else {
      // Default theme for SSR
      this.setTheme('light');
    }
  }

  getAvailableThemes(): {[key: string]: any} {
    return this.themes;
  }

  getCurrentTheme(): string {
    return this.currentTheme.value;
  }
}