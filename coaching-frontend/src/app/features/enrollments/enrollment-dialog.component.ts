import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ApiService } from '../../core/services/api.service';
import { Enrollment, Student, Course } from '../../core/models/interfaces';

@Component({
  selector: 'app-enrollment-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Enrollment' : 'New Enrollment' }}</h2>
    <form [formGroup]="enrollmentForm" (ngSubmit)="onSubmit()">
      <mat-dialog-content>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Student</mat-label>
          <mat-select formControlName="student_id">
            <mat-option *ngFor="let student of students" [value]="student.id">
              {{student.name}}
            </mat-option>
          </mat-select>
          <mat-error *ngIf="enrollmentForm.get('student_id')?.hasError('required')">
            Student is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Course</mat-label>
          <mat-select formControlName="course_id">
            <mat-option *ngFor="let course of courses" [value]="course.id">
              {{course.name}}
            </mat-option>
          </mat-select>
          <mat-error *ngIf="enrollmentForm.get('course_id')?.hasError('required')">
            Course is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status">
            <mat-option value="active">Active</mat-option>
            <mat-option value="completed">Completed</mat-option>
            <mat-option value="cancelled">Cancelled</mat-option>
          </mat-select>
          <mat-error *ngIf="enrollmentForm.get('status')?.hasError('required')">
            Status is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Start Date</mat-label>
          <input matInput [matDatepicker]="startPicker" formControlName="start_date">
          <mat-datepicker-toggle matSuffix [for]="startPicker"></mat-datepicker-toggle>
          <mat-datepicker #startPicker></mat-datepicker>
          <mat-error *ngIf="enrollmentForm.get('start_date')?.hasError('required')">
            Start date is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>End Date</mat-label>
          <input matInput [matDatepicker]="endPicker" formControlName="end_date">
          <mat-datepicker-toggle matSuffix [for]="endPicker"></mat-datepicker-toggle>
          <mat-datepicker #endPicker></mat-datepicker>
          <mat-error *ngIf="enrollmentForm.get('end_date')?.hasError('required')">
            End date is required
          </mat-error>
        </mat-form-field>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="onCancel()">Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="enrollmentForm.invalid">
          {{ data ? 'Update' : 'Create' }}
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: [`
    mat-dialog-content {
      min-width: 400px;
    }

    .full-width {
      width: 100%;
      margin-bottom: 1rem;
    }

    mat-dialog-actions {
      padding: 1rem 0;
    }
  `]
})
export class EnrollmentDialogComponent implements OnInit {
  enrollmentForm: FormGroup;
  students: Student[] = [];
  courses: Course[] = [];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    public dialogRef: MatDialogRef<EnrollmentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Enrollment | null
  ) {
    this.enrollmentForm = this.fb.group({
      student_id: [data?.student_id || '', [Validators.required]],
      course_id: [data?.course_id || '', [Validators.required]],
      status: [data?.status || 'active', [Validators.required]],
      start_date: [data?.start_date ? new Date(data.start_date) : '', [Validators.required]],
      end_date: [data?.end_date ? new Date(data.end_date) : '', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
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

  onSubmit(): void {
    if (this.enrollmentForm.valid) {
      const enrollmentData = {
        ...this.enrollmentForm.value,
        id: this.data?.id,
        start_date: this.enrollmentForm.value.start_date.toISOString(),
        end_date: this.enrollmentForm.value.end_date.toISOString()
      };
      this.dialogRef.close(enrollmentData);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
} 