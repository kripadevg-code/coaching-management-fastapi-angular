import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Course } from '../../core/models/interfaces';

@Component({
  selector: 'app-course-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Course' : 'New Course' }}</h2>
    <form [formGroup]="courseForm" (ngSubmit)="onSubmit()">
      <mat-dialog-content>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Course Name</mat-label>
          <input matInput formControlName="name" placeholder="Enter course name">
          <mat-error *ngIf="courseForm.get('name')?.hasError('required')">
            Course name is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3" placeholder="Enter course description"></textarea>
          <mat-error *ngIf="courseForm.get('description')?.hasError('required')">
            Description is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Duration (months)</mat-label>
          <input matInput type="number" formControlName="duration" min="1" max="12">
          <mat-error *ngIf="courseForm.get('duration')?.hasError('required')">
            Duration is required
          </mat-error>
          <mat-error *ngIf="courseForm.get('duration')?.hasError('min') || courseForm.get('duration')?.hasError('max')">
            Duration must be between 1 and 12 months
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Price</mat-label>
          <input matInput type="number" formControlName="price" min="0">
          <mat-error *ngIf="courseForm.get('price')?.hasError('required')">
            Price is required
          </mat-error>
          <mat-error *ngIf="courseForm.get('price')?.hasError('min')">
            Price must be greater than 0
          </mat-error>
        </mat-form-field>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="onCancel()">Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="courseForm.invalid">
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
export class CourseDialogComponent {
  courseForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<CourseDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Course | null
  ) {
    this.courseForm = this.fb.group({
      name: [data?.name || '', [Validators.required]],
      description: [data?.description || '', [Validators.required]],
      duration: [data?.duration || '', [Validators.required, Validators.min(1), Validators.max(12)]],
      price: [data?.price || '', [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit(): void {
    if (this.courseForm.valid) {
      const courseData = {
        ...this.courseForm.value,
        id: this.data?.id
      };
      this.dialogRef.close(courseData);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
} 