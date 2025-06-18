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
import { Payment, Enrollment } from '../../core/models/interfaces';

@Component({
  selector: 'app-payment-dialog',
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
    <div class="dialog-container">
      <h2 mat-dialog-title>{{data ? 'Edit' : 'New'}} Payment</h2>
      <form [formGroup]="paymentForm" (ngSubmit)="onSubmit()">
        <mat-dialog-content>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Enrollment</mat-label>
            <mat-select formControlName="enrollment_id">
              <mat-option *ngFor="let enrollment of enrollments" [value]="enrollment.id">
                {{getEnrollmentInfo(enrollment)}}
              </mat-option>
            </mat-select>
            <mat-error *ngIf="paymentForm.get('enrollment_id')?.hasError('required')">
              Enrollment is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Amount</mat-label>
            <input matInput type="number" formControlName="amount" min="0" step="0.01">
            <mat-error *ngIf="paymentForm.get('amount')?.hasError('required')">
              Amount is required
            </mat-error>
            <mat-error *ngIf="paymentForm.get('amount')?.hasError('min')">
              Amount must be greater than 0
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Payment Date</mat-label>
            <input matInput [matDatepicker]="picker" formControlName="payment_date">
            <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
            <mat-error *ngIf="paymentForm.get('payment_date')?.hasError('required')">
              Payment date is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Payment Method</mat-label>
            <mat-select formControlName="payment_method">
              <mat-option value="cash">Cash</mat-option>
              <mat-option value="credit_card">Credit Card</mat-option>
              <mat-option value="bank_transfer">Bank Transfer</mat-option>
              <mat-option value="other">Other</mat-option>
            </mat-select>
            <mat-error *ngIf="paymentForm.get('payment_method')?.hasError('required')">
              Payment method is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Status</mat-label>
            <mat-select formControlName="status">
              <mat-option value="pending">Pending</mat-option>
              <mat-option value="completed">Completed</mat-option>
              <mat-option value="failed">Failed</mat-option>
              <mat-option value="refunded">Refunded</mat-option>
            </mat-select>
            <mat-error *ngIf="paymentForm.get('status')?.hasError('required')">
              Status is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Notes</mat-label>
            <textarea matInput formControlName="notes" rows="3"></textarea>
          </mat-form-field>
        </mat-dialog-content>

        <mat-dialog-actions align="end">
          <button mat-button type="button" (click)="onCancel()">Cancel</button>
          <button mat-raised-button color="primary" type="submit" [disabled]="paymentForm.invalid">
            {{data ? 'Update' : 'Create'}}
          </button>
        </mat-dialog-actions>
      </form>
    </div>
  `,
  styles: [`
    .dialog-container {
      padding: 1rem;
      min-width: 500px;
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
export class PaymentDialogComponent implements OnInit {
  paymentForm: FormGroup;
  enrollments: Enrollment[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<PaymentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Payment | null,
    private apiService: ApiService
  ) {
    this.paymentForm = this.fb.group({
      enrollment_id: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0)]],
      payment_date: ['', Validators.required],
      payment_method: ['', Validators.required],
      status: ['', Validators.required],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.loadEnrollments();
    if (this.data) {
      this.paymentForm.patchValue(this.data);
    }
  }

  loadEnrollments(): void {
    this.apiService.get<Enrollment[]>('enrollments').subscribe({
      next: (response) => {
        this.enrollments = response.data;
      },
      error: (error) => {
        console.error('Error loading enrollments:', error);
      }
    });
  }

  getEnrollmentInfo(enrollment: Enrollment): string {
    return `Enrollment #${enrollment.id}`;
  }

  onSubmit(): void {
    if (this.paymentForm.valid) {
      const formValue = this.paymentForm.value;
      if (this.data) {
        formValue.id = this.data.id;
      }
      this.dialogRef.close(formValue);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
} 