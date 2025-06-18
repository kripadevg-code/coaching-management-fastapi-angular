import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule
  ],
  template: `
    <div *ngIf="!isLoginPage(); else loginTemplate">
      <mat-sidenav-container class="sidenav-container">
        <mat-sidenav #drawer class="sidenav" fixedInViewport
            [mode]="'side'"
            [opened]="true">
          <mat-toolbar>Menu</mat-toolbar>
          <mat-nav-list>
            <a mat-list-item [routerLink]="['/dashboard']" routerLinkActive="active">
              <mat-icon>dashboard</mat-icon>
              <span>Dashboard</span>
            </a>
            <a mat-list-item [routerLink]="['/students']" routerLinkActive="active">
              <mat-icon>people</mat-icon>
              <span>Students</span>
            </a>
            <a mat-list-item [routerLink]="['/teachers']" routerLinkActive="active">
              <mat-icon>school</mat-icon>
              <span>Teachers</span>
            </a>
            <a mat-list-item [routerLink]="['/courses']" routerLinkActive="active">
              <mat-icon>book</mat-icon>
              <span>Courses</span>
            </a>
            <a mat-list-item [routerLink]="['/batches']" routerLinkActive="active">
              <mat-icon>groups</mat-icon>
              <span>Batches</span>
            </a>
            <a mat-list-item [routerLink]="['/attendance']" routerLinkActive="active">
              <mat-icon>event_available</mat-icon>
              <span>Attendance</span>
            </a>
            <a mat-list-item [routerLink]="['/exams']" routerLinkActive="active">
              <mat-icon>assignment</mat-icon>
              <span>Exams</span>
            </a>
            <a mat-list-item [routerLink]="['/fees']" routerLinkActive="active">
              <mat-icon>payments</mat-icon>
              <span>Fees</span>
            </a>
            <a mat-list-item [routerLink]="['/users']" routerLinkActive="active">
              <mat-icon>person</mat-icon>
              <span>Users</span>
            </a>
            <a mat-list-item [routerLink]="['/coaching-centers']" routerLinkActive="active">
              <mat-icon>business</mat-icon>
              <span>Coaching Centers</span>
            </a>
          </mat-nav-list>
        </mat-sidenav>
        <mat-sidenav-content>
          <mat-toolbar color="primary">
            <button mat-icon-button (click)="drawer.toggle()">
              <mat-icon>menu</mat-icon>
            </button>
            <span>Coaching Management System</span>
            <span class="toolbar-spacer"></span>
            <button mat-icon-button [matMenuTriggerFor]="userMenu">
              <mat-icon>account_circle</mat-icon>
            </button>
            <mat-menu #userMenu="matMenu">
              <button mat-menu-item (click)="logout()">
                <mat-icon>exit_to_app</mat-icon>
                <span>Logout</span>
              </button>
            </mat-menu>
          </mat-toolbar>
          <div class="content">
            <router-outlet></router-outlet>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>

    <ng-template #loginTemplate>
      <router-outlet></router-outlet>
    </ng-template>
  `,
  styles: [`
    .sidenav-container {
      height: 100vh;
    }
    .sidenav {
      width: 250px;
    }
    .toolbar-spacer {
      flex: 1 1 auto;
    }
    .content {
      padding: 20px;
    }
    mat-nav-list a {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .active {
      background-color: rgba(0, 0, 0, 0.04);
    }
  `]
})
export class AppComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  isLoginPage(): boolean {
    return this.router.url === '/login';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
} 