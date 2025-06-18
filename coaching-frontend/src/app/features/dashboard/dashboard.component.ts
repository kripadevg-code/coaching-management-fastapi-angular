import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <div class="dashboard-container">
      <h1>Welcome to Coaching Management System</h1>
      
      <div class="stats-grid">
        <mat-card>
          <mat-card-content>
            <div class="stat-item">
              <mat-icon>people</mat-icon>
              <div class="stat-info">
                <h3>Total Students</h3>
                <p>0</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card>
          <mat-card-content>
            <div class="stat-item">
              <mat-icon>school</mat-icon>
              <div class="stat-info">
                <h3>Total Teachers</h3>
                <p>0</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card>
          <mat-card-content>
            <div class="stat-item">
              <mat-icon>book</mat-icon>
              <div class="stat-info">
                <h3>Active Courses</h3>
                <p>0</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card>
          <mat-card-content>
            <div class="stat-item">
              <mat-icon>groups</mat-icon>
              <div class="stat-info">
                <h3>Active Batches</h3>
                <p>0</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="empty-state">
        <mat-icon class="empty-icon">dashboard</mat-icon>
        <h2>No Data Available</h2>
        <p>Start by adding students, teachers, courses, and batches to see your dashboard statistics.</p>
        <button mat-raised-button color="primary" routerLink="/students">
          <mat-icon>add</mat-icon>
          Add First Student
        </button>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 2rem;
    }

    h1 {
      margin-bottom: 2rem;
      color: #333;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-item {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .stat-item mat-icon {
      font-size: 2.5rem;
      width: 2.5rem;
      height: 2.5rem;
      color: #1976d2;
    }

    .stat-info h3 {
      margin: 0;
      font-size: 1rem;
      color: #666;
    }

    .stat-info p {
      margin: 0.5rem 0 0;
      font-size: 1.5rem;
      font-weight: 500;
      color: #333;
    }

    .empty-state {
      text-align: center;
      padding: 3rem;
      background: #f5f5f5;
      border-radius: 8px;
      margin-top: 2rem;
    }

    .empty-icon {
      font-size: 4rem;
      width: 4rem;
      height: 4rem;
      color: #ccc;
      margin-bottom: 1rem;
    }

    .empty-state h2 {
      color: #666;
      margin-bottom: 1rem;
    }

    .empty-state p {
      color: #888;
      margin-bottom: 2rem;
    }

    button {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }
  `]
})
export class DashboardComponent {}
