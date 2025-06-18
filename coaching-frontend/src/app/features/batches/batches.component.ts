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
  selector: 'app-batches',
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
    <div class="batches-container">
      <div class="header">
        <h1>Batches</h1>
        <button mat-raised-button color="primary">
          <mat-icon>add</mat-icon>
          Add New Batch
        </button>
      </div>

      <div class="empty-state">
        <mat-icon class="empty-icon">groups</mat-icon>
        <h2>No Batches Found</h2>
        <p>Start by creating your first batch to organize students into groups.</p>
        <button mat-raised-button color="primary">
          <mat-icon>add</mat-icon>
          Create First Batch
        </button>
      </div>
    </div>
  `,
  styles: [`
    .batches-container {
      padding: 2rem;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;

      h1 {
        margin: 0;
        color: #333;
      }

      button {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }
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
export class BatchesComponent {}
