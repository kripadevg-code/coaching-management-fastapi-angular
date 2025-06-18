import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTable } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Student } from '../../core/models/student.model';
import { StudentDialogComponent } from './student-dialog/student-dialog.component';
import { ApiService } from '../../core/services/api.service';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatTooltipModule
  ],
  template: `
    <div class="container">
      <div class="header">
        <div class="title-section">
          <h1>Students</h1>
          <p class="subtitle">Manage your student records and information</p>
        </div>
        <button mat-raised-button color="primary" (click)="openDialog()" class="add-button">
          <mat-icon>add</mat-icon>
          Add Student
        </button>
      </div>

      <mat-card class="search-card">
        <mat-form-field appearance="outline" class="search-field">
          <mat-label>Search Students</mat-label>
          <input matInput (keyup)="applyFilter($event)" placeholder="Search by name, email, or phone" #input>
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
      </mat-card>

      <div class="table-container" *ngIf="!isLoading && dataSource.data.length > 0">
        <mat-card class="table-card">
          <table mat-table [dataSource]="dataSource" matSort class="mat-elevation-z0">
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
              <td mat-cell *matCellDef="let row">{{row.name}}</td>
            </ng-container>

            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Email</th>
              <td mat-cell *matCellDef="let row">{{row.email}}</td>
            </ng-container>

            <ng-container matColumnDef="phone">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Phone</th>
              <td mat-cell *matCellDef="let row">{{row.phone}}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let row">
                <button mat-icon-button color="primary" (click)="openDialog(row)" matTooltip="Edit Student">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button color="warn" (click)="deleteStudent(row)" matTooltip="Delete Student">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>

            <tr class="mat-row" *matNoDataRow>
              <td class="mat-cell" colspan="4">No data matching the filter "{{input.value}}"</td>
            </tr>
          </table>

          <mat-paginator [pageSizeOptions]="[5, 10, 25, 100]" aria-label="Select page of students"></mat-paginator>
        </mat-card>
      </div>

      <div class="loading-container" *ngIf="isLoading">
        <mat-spinner diameter="50"></mat-spinner>
        <p>Loading students...</p>
      </div>

      <div class="empty-state" *ngIf="!isLoading && dataSource.data.length === 0">
        <mat-card>
          <div class="empty-state-content">
            <mat-icon class="empty-icon">school</mat-icon>
            <h2>No Students Found</h2>
            <p>Start by adding your first student to the system</p>
            <button mat-raised-button color="primary" (click)="openDialog()">
              <mat-icon>add</mat-icon>
              Add First Student
            </button>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .title-section {
      h1 {
        margin: 0;
        font-size: 24px;
        font-weight: 500;
        color: #1a1a1a;
      }

      .subtitle {
        margin: 4px 0 0;
        color: #666;
        font-size: 14px;
      }
    }

    .add-button {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 4px;
    }

    .search-card {
      margin-bottom: 24px;
      padding: 16px;
    }

    .search-field {
      width: 100%;
    }

    .table-container {
      margin-top: 24px;
    }

    .table-card {
      overflow: hidden;
    }

    table {
      width: 100%;
    }

    .mat-column-actions {
      width: 120px;
      text-align: center;
    }

    .mat-header-cell {
      font-weight: 600;
      color: #1a1a1a;
    }

    .mat-row:hover {
      background-color: #f5f5f5;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 48px;
      gap: 16px;

      p {
        color: #666;
        margin: 0;
      }
    }

    .empty-state {
      margin-top: 48px;

      .empty-state-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 48px;
        text-align: center;

        .empty-icon {
          font-size: 64px;
          width: 64px;
          height: 64px;
          color: #ccc;
          margin-bottom: 16px;
        }

        h2 {
          margin: 0 0 8px;
          color: #1a1a1a;
        }

        p {
          margin: 0 0 24px;
          color: #666;
        }

        button {
          display: flex;
          align-items: center;
          gap: 8px;
        }
      }
    }

    .mat-mdc-row .mat-mdc-cell {
      border-bottom: 1px solid transparent;
      border-top: 1px solid transparent;
    }

    .mat-mdc-row:hover .mat-mdc-cell {
      border-color: currentColor;
    }
  `]
})
export class StudentsComponent implements OnInit {
  displayedColumns: string[] = ['name', 'email', 'phone', 'actions'];
  dataSource: MatTableDataSource<Student>;
  isLoading = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<Student>;

  constructor(
    private dialog: MatDialog,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {
    this.dataSource = new MatTableDataSource<Student>([]);
  }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.isLoading = true;
    this.apiService.getStudents().subscribe({
      next: (students) => {
        this.dataSource = new MatTableDataSource(students);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading students:', error);
        this.snackBar.open('Error loading students. Please try again.', 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.isLoading = false;
      }
    });
  }

  openDialog(student?: Student): void {
    const dialogRef = this.dialog.open(StudentDialogComponent, {
      width: '500px',
      data: student || null,
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (student) {
          this.updateStudent(student.id, result);
        } else {
          this.createStudent(result);
        }
      }
    });
  }

  createStudent(student: Student): void {
    this.isLoading = true;
    this.apiService.createStudent(student).subscribe({
      next: () => {
        this.loadStudents();
        this.snackBar.open('Student created successfully', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      },
      error: (error) => {
        console.error('Error creating student:', error);
        this.snackBar.open('Error creating student. Please try again.', 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.isLoading = false;
      }
    });
  }

  updateStudent(id: string | undefined, student: Student): void {
    if (!id) {
      this.snackBar.open('Invalid student ID', 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
      return;
    }
    this.isLoading = true;
    this.apiService.updateStudent(id, student).subscribe({
      next: () => {
        this.loadStudents();
        this.snackBar.open('Student updated successfully', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      },
      error: (error) => {
        console.error('Error updating student:', error);
        this.snackBar.open('Error updating student. Please try again.', 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.isLoading = false;
      }
    });
  }

  deleteStudent(student: Student): void {
    if (!student.id) {
      this.snackBar.open('Invalid student ID', 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
      return;
    }
    if (confirm('Are you sure you want to delete this student? This action cannot be undone.')) {
      this.isLoading = true;
      this.apiService.deleteStudent(student.id).subscribe({
        next: () => {
          this.loadStudents();
          this.snackBar.open('Student deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (error) => {
          console.error('Error deleting student:', error);
          this.snackBar.open('Error deleting student. Please try again.', 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
          this.isLoading = false;
        }
      });
    }
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
} 