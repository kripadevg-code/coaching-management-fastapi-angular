import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-coaching-centers',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule
  ],
  template: `
    <div class="container">
      <div class="header">
        <h1>Coaching Centers</h1>
        <button mat-raised-button color="primary">
          <mat-icon>add</mat-icon>
          Add New Center
        </button>
      </div>

      <mat-card class="empty-state">
        <mat-icon>business</mat-icon>
        <h2>No Centers Found</h2>
        <p>Start by adding your first coaching center</p>
        <button mat-raised-button color="primary">Add First Center</button>
      </mat-card>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 40px;
      text-align: center;
    }
    .empty-state mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #ccc;
      margin-bottom: 16px;
    }
    .empty-state h2 {
      margin: 0 0 8px;
      color: #666;
    }
    .empty-state p {
      color: #999;
      margin-bottom: 24px;
    }
  `]
})
export class CoachingCentersComponent {}
