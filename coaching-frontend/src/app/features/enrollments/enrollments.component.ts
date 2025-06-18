import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../../core/services/api.service';
import { Enrollment, Student, Course } from '../../core/models/interfaces';
import { EnrollmentDialogComponent } from './enrollment-dialog.component';

@Component({
  selector: 'app-enrollments',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  template: `
    <div class="enrollments-container">
      <div class="header">
        <h1>Enrollments</h1>
        <button mat-raised-button color="primary" (click)="openEnrollmentDialog()">
          <mat-icon>add</mat-icon>
          New Enrollment
        </button>
      </div>

      <table mat-table [dataSource]="enrollments" class="mat-elevation-z8">
        <ng-container matColumnDef="student">
          <th mat-header-cell *matHeaderCellDef>Student</th>
          <td mat-cell *matCellDef="let enrollment">{{getStudentName(enrollment.student_id)}}</td>
        </ng-container>

        <ng-container matColumnDef="course">
          <th mat-header-cell *matHeaderCellDef>Course</th>
          <td mat-cell *matCellDef="let enrollment">{{getCourseName(enrollment.course_id)}}</td>
        </ng-container>

        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let enrollment">
            <span [class]="'status-badge ' + enrollment.status">
              {{enrollment.status}}
            </span>
          </td>
        </ng-container>

        <ng-container matColumnDef="start_date">
          <th mat-header-cell *matHeaderCellDef>Start Date</th>
          <td mat-cell *matCellDef="let enrollment">{{enrollment.start_date | date}}</td>
        </ng-container>

        <ng-container matColumnDef="end_date">
          <th mat-header-cell *matHeaderCellDef>End Date</th>
          <td mat-cell *matCellDef="let enrollment">{{enrollment.end_date | date}}</td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let enrollment">
            <button mat-icon-button color="primary" (click)="editEnrollment(enrollment)">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button color="warn" (click)="deleteEnrollment(enrollment)">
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
    .enrollments-container {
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

    .status-badge {
      padding: 4px 8px;
      border-radius: 4px;
      text-transform: capitalize;
      font-size: 0.875rem;

      &.active {
        background-color: #e8f5e9;
        color: #2e7d32;
      }

      &.completed {
        background-color: #e3f2fd;
        color: #1565c0;
      }

      &.cancelled {
        background-color: #ffebee;
        color: #c62828;
      }
    }
  `]
})
export class EnrollmentsComponent implements OnInit {
  enrollments: Enrollment[] = [];
  students: Student[] = [];
  courses: Course[] = [];
  displayedColumns: string[] = ['student', 'course', 'status', 'start_date', 'end_date', 'actions'];

  constructor(
    private apiService: ApiService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    // Load enrollments
    this.apiService.get<Enrollment[]>('enrollments').subscribe({
      next: (response) => {
        this.enrollments = response.data;
      },
      error: (error) => {
        this.snackBar.open('Error loading enrollments', 'Close', { duration: 3000 });
        console.error('Error loading enrollments:', error);
      }
    });

    // Load students
    this.apiService.get<Student[]>('students').subscribe({
      next: (response) => {
        this.students = response.data;
      },
      error: (error) => {
        console.error('Error loading students:', error);
      }
    });

    // Load courses
    this.apiService.get<Course[]>('courses').subscribe({
      next: (response) => {
        this.courses = response.data;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
      }
    });
  }

  getStudentName(studentId: string): string {
    const student = this.students.find(s => s.id === studentId);
    return student ? student.name : 'Unknown';
  }

  getCourseName(courseId: string): string {
    const course = this.courses.find(c => c.id === courseId);
    return course ? course.name : 'Unknown';
  }

  openEnrollmentDialog(enrollment?: Enrollment): void {
    const dialogRef = this.dialog.open(EnrollmentDialogComponent, {
      data: enrollment || null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.id) {
          // Update existing enrollment
          this.apiService.put<Enrollment>(`enrollments/${result.id}`, result).subscribe({
            next: () => {
              this.snackBar.open('Enrollment updated successfully', 'Close', { duration: 3000 });
              this.loadData();
            },
            error: (error) => {
              this.snackBar.open('Error updating enrollment', 'Close', { duration: 3000 });
              console.error('Error updating enrollment:', error);
            }
          });
        } else {
          // Create new enrollment
          this.apiService.post<Enrollment>('enrollments', result).subscribe({
            next: () => {
              this.snackBar.open('Enrollment created successfully', 'Close', { duration: 3000 });
              this.loadData();
            },
            error: (error) => {
              this.snackBar.open('Error creating enrollment', 'Close', { duration: 3000 });
              console.error('Error creating enrollment:', error);
            }
          });
        }
      }
    });
  }

  editEnrollment(enrollment: Enrollment): void {
    this.openEnrollmentDialog(enrollment);
  }

  deleteEnrollment(enrollment: Enrollment): void {
    if (confirm('Are you sure you want to delete this enrollment?')) {
      this.apiService.delete<Enrollment>(`enrollments/${enrollment.id}`).subscribe({
        next: () => {
          this.snackBar.open('Enrollment deleted successfully', 'Close', { duration: 3000 });
          this.loadData();
        },
        error: (error) => {
          this.snackBar.open('Error deleting enrollment', 'Close', { duration: 3000 });
          console.error('Error deleting enrollment:', error);
        }
      });
    }
  }
} 