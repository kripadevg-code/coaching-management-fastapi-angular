import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../../core/services/api.service';
import { Course } from '../../core/models/interfaces';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  template: `
    <div class="courses-container">
      <div class="header">
        <h1>Courses</h1>
        <button mat-raised-button color="primary" (click)="openCourseDialog()">
          <mat-icon>add</mat-icon>
          Add Course
        </button>
      </div>

      <table mat-table [dataSource]="courses" class="mat-elevation-z8">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let course">{{course.name}}</td>
        </ng-container>

        <ng-container matColumnDef="description">
          <th mat-header-cell *matHeaderCellDef>Description</th>
          <td mat-cell *matCellDef="let course">{{course.description}}</td>
        </ng-container>

        <ng-container matColumnDef="duration">
          <th mat-header-cell *matHeaderCellDef>Duration (months)</th>
          <td mat-cell *matCellDef="let course">{{course.duration}}</td>
        </ng-container>

        <ng-container matColumnDef="price">
          <th mat-header-cell *matHeaderCellDef>Price</th>
          <td mat-cell *matCellDef="let course">{{course.price | currency}}</td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let course">
            <button mat-icon-button color="primary" (click)="editCourse(course)">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button color="warn" (click)="deleteCourse(course)">
              <mat-icon>delete</mat-icon>
            </button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
    </div>
  `,
  styles: [`
    .courses-container {
      padding: 2rem;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;

      h1 {
        margin: 0;
      }
    }

    table {
      width: 100%;
    }

    .mat-column-actions {
      width: 120px;
      text-align: center;
    }
  `]
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  displayedColumns: string[] = ['name', 'description', 'duration', 'price', 'actions'];

  constructor(
    private apiService: ApiService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.apiService.get<Course[]>('courses').subscribe({
      next: (response) => {
        this.courses = response.data;
      },
      error: (error) => {
        this.snackBar.open('Error loading courses', 'Close', { duration: 3000 });
        console.error('Error loading courses:', error);
      }
    });
  }

  openCourseDialog(course?: Course): void {
    // TODO: Implement course dialog
  }

  editCourse(course: Course): void {
    this.openCourseDialog(course);
  }

  deleteCourse(course: Course): void {
    if (confirm(`Are you sure you want to delete ${course.name}?`)) {
      this.apiService.delete<Course>(`courses/${course.id}`).subscribe({
        next: () => {
          this.snackBar.open('Course deleted successfully', 'Close', { duration: 3000 });
          this.loadCourses();
        },
        error: (error) => {
          this.snackBar.open('Error deleting course', 'Close', { duration: 3000 });
          console.error('Error deleting course:', error);
        }
      });
    }
  }
}
