import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, User } from '../services/auth.service';
import { Router } from '@angular/router';
import { DashboardStatsComponent } from './dashboard/dashboard-stats/dashboard-stats.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, DashboardStatsComponent],
  template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <div class="header-content">
          <h1>Admin Dashboard</h1>
          <div class="user-info">
            <span>Welcome, {{ currentUser?.first_name }} {{ currentUser?.last_name }}</span>
            <span class="role-badge" [class]="currentUser?.role">{{ currentUser?.role | titlecase }}</span>
            <button class="btn btn-secondary" (click)="logout()">Logout</button>
          </div>
        </div>
      </div>

      <div *ngIf="isSuperAdmin" class="super-admin-section">
        <h2>Super Admin Controls</h2>
        <div class="admin-controls">
          <button class="btn btn-primary" (click)="showCreateAdmin = !showCreateAdmin">
            {{ showCreateAdmin ? 'Cancel' : 'Create New Admin' }}
          </button>
          <button class="btn btn-info" (click)="loadAdmins()">View All Admins</button>
        </div>

        <div *ngIf="showCreateAdmin" class="create-admin-form">
          <h3>Create New Admin</h3>
          <form (ngSubmit)="createAdmin()" #adminForm="ngForm">
            <div class="form-row">
              <div class="form-group">
                <label>Email</label>
                <input type="email" [(ngModel)]="newAdmin.email" name="email" required />
              </div>
              <div class="form-group">
                <label>Password</label>
                <input type="password" [(ngModel)]="newAdmin.password" name="password" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>First Name</label>
                <input type="text" [(ngModel)]="newAdmin.first_name" name="first_name" required />
              </div>
              <div class="form-group">
                <label>Last Name</label>
                <input type="text" [(ngModel)]="newAdmin.last_name" name="last_name" required />
              </div>
            </div>
            <button type="submit" class="btn btn-success" [disabled]="loading">
              {{ loading ? 'Creating...' : 'Create Admin' }}
            </button>
          </form>
        </div>

        <div *ngIf="showAdminList && admins.length > 0" class="admin-list">
          <h3>All Admins</h3>
          <div class="admin-cards">
            <div *ngFor="let admin of admins" class="admin-card">
              <div class="admin-info">
                <h4>{{ admin.first_name }} {{ admin.last_name }}</h4>
                <p>{{ admin.email }}</p>
                <span class="status" [class.active]="admin.is_active">
                  {{ admin.is_active ? 'Active' : 'Inactive' }}
                </span>
              </div>
              <button class="btn btn-danger btn-sm" (click)="deleteAdmin(admin.id)">Delete</button>
            </div>
          </div>
        </div>
      </div>

      <app-dashboard-stats></app-dashboard-stats>

      <div *ngIf="error" class="alert alert-error">{{ error }}</div>
      <div *ngIf="success" class="alert alert-success">{{ success }}</div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .dashboard-header {
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 20px;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .role-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
      text-transform: uppercase;
    }

    .role-badge.super_admin {
      background: #ff6b6b;
      color: white;
    }

    .role-badge.admin {
      background: #4ecdc4;
      color: white;
    }

    .super-admin-section {
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 20px;
      border-left: 4px solid #ff6b6b;
    }

    .admin-controls {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .create-admin-form {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      margin-top: 20px;
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 15px;
    }

    .form-group {
      flex: 1;
    }

    .form-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }

    .form-group input {
      width: 100%;
      padding: 8px 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      box-sizing: border-box;
    }

    .admin-list {
      margin-top: 20px;
    }

    .admin-cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 15px;
      margin-top: 15px;
    }

    .admin-card {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .admin-info h4 {
      margin: 0 0 5px 0;
    }

    .admin-info p {
      margin: 0 0 5px 0;
      color: #666;
    }

    .status {
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 12px;
      background: #dc3545;
      color: white;
    }

    .status.active {
      background: #28a745;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      text-decoration: none;
      display: inline-block;
    }

    .btn-primary { background: #007bff; color: white; }
    .btn-secondary { background: #6c757d; color: white; }
    .btn-success { background: #28a745; color: white; }
    .btn-danger { background: #dc3545; color: white; }
    .btn-info { background: #17a2b8; color: white; }
    .btn-sm { padding: 4px 8px; font-size: 12px; }

    .btn:hover {
      opacity: 0.9;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .alert {
      padding: 12px;
      border-radius: 4px;
      margin: 10px 0;
    }

    .alert-error {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }

    .alert-success {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  admins: User[] = [];
  showCreateAdmin = false;
  showAdminList = false;
  loading = false;
  error: string | null = null;
  success: string | null = null;

  newAdmin = {
    email: '',
    password: '',
    first_name: '',
    last_name: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.getCurrentUser().subscribe(user => {
      this.currentUser = user;
      if (!user || !this.authService.isAdmin()) {
        this.router.navigate(['/login']);
        return;
      }
    });
  }

  get isSuperAdmin(): boolean {
    return this.authService.isSuperAdmin();
  }

  createAdmin() {
    if (!this.newAdmin.email || !this.newAdmin.password || !this.newAdmin.first_name || !this.newAdmin.last_name) {
      this.error = 'All fields are required';
      return;
    }

    this.loading = true;
    this.error = null;

    this.authService.createAdmin(this.newAdmin).subscribe({
      next: (admin) => {
        this.loading = false;
        this.success = `Admin ${admin.first_name} ${admin.last_name} created successfully`;
        this.newAdmin = { email: '', password: '', first_name: '', last_name: '' };
        this.showCreateAdmin = false;
        setTimeout(() => this.success = null, 3000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.detail || 'Failed to create admin';
      }
    });
  }

  loadAdmins() {
    this.showAdminList = !this.showAdminList;
    if (this.showAdminList) {
      this.authService.getAdmins().subscribe({
        next: (admins) => {
          this.admins = admins;
        },
        error: (err) => {
          this.error = 'Failed to load admins';
        }
      });
    }
  }

  deleteAdmin(adminId: string) {
    if (confirm('Are you sure you want to delete this admin?')) {
      this.authService.deleteAdmin(adminId).subscribe({
        next: () => {
          this.success = 'Admin deleted successfully';
          this.loadAdmins();
          setTimeout(() => this.success = null, 3000);
        },
        error: (err) => {
          this.error = 'Failed to delete admin';
        }
      });
    }
  }

  logout() {
    this.authService.logout();
  }
}