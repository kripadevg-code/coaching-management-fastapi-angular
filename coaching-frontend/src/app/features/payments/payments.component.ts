import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../../core/services/api.service';
import { Payment, Enrollment } from '../../core/models/interfaces';
import { PaymentDialogComponent } from './payment-dialog.component';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  template: `
    <div class="payments-container">
      <div class="header">
        <h1>Payments</h1>
        <button mat-raised-button color="primary" (click)="openPaymentDialog()">
          <mat-icon>add</mat-icon>
          New Payment
        </button>
      </div>

      <table mat-table [dataSource]="payments" class="mat-elevation-z8">
        <ng-container matColumnDef="enrollment">
          <th mat-header-cell *matHeaderCellDef>Enrollment</th>
          <td mat-cell *matCellDef="let payment">{{getEnrollmentInfo(payment.enrollment_id)}}</td>
        </ng-container>

        <ng-container matColumnDef="amount">
          <th mat-header-cell *matHeaderCellDef>Amount</th>
          <td mat-cell *matCellDef="let payment">{{payment.amount | currency}}</td>
        </ng-container>

        <ng-container matColumnDef="payment_date">
          <th mat-header-cell *matHeaderCellDef>Payment Date</th>
          <td mat-cell *matCellDef="let payment">{{payment.payment_date | date}}</td>
        </ng-container>

        <ng-container matColumnDef="payment_method">
          <th mat-header-cell *matHeaderCellDef>Payment Method</th>
          <td mat-cell *matCellDef="let payment">
            <span class="payment-method">{{payment.payment_method}}</span>
          </td>
        </ng-container>

        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let payment">
            <span [class]="'status-badge ' + payment.status">
              {{payment.status}}
            </span>
          </td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let payment">
            <button mat-icon-button color="primary" (click)="editPayment(payment)">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button color="warn" (click)="deletePayment(payment)">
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
    .payments-container {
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

    .payment-method {
      text-transform: capitalize;
    }

    .status-badge {
      padding: 4px 8px;
      border-radius: 4px;
      text-transform: capitalize;
      font-size: 0.875rem;

      &.pending {
        background-color: #fff3e0;
        color: #e65100;
      }

      &.completed {
        background-color: #e8f5e9;
        color: #2e7d32;
      }

      &.failed {
        background-color: #ffebee;
        color: #c62828;
      }

      &.refunded {
        background-color: #e3f2fd;
        color: #1565c0;
      }
    }
  `]
})
export class PaymentsComponent implements OnInit {
  payments: Payment[] = [];
  enrollments: Enrollment[] = [];
  displayedColumns: string[] = ['enrollment', 'amount', 'payment_date', 'payment_method', 'status', 'actions'];

  constructor(
    private apiService: ApiService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    // Load payments
    this.apiService.get<Payment[]>('payments').subscribe({
      next: (response) => {
        this.payments = response.data;
      },
      error: (error) => {
        this.snackBar.open('Error loading payments', 'Close', { duration: 3000 });
        console.error('Error loading payments:', error);
      }
    });

    // Load enrollments
    this.apiService.get<Enrollment[]>('enrollments').subscribe({
      next: (response) => {
        this.enrollments = response.data;
      },
      error: (error) => {
        console.error('Error loading enrollments:', error);
      }
    });
  }

  getEnrollmentInfo(enrollmentId: string): string {
    const enrollment = this.enrollments.find(e => e.id === enrollmentId);
    return enrollment ? `Enrollment #${enrollment.id}` : 'Unknown';
  }

  openPaymentDialog(payment?: Payment): void {
    const dialogRef = this.dialog.open(PaymentDialogComponent, {
      data: payment || null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.id) {
          // Update existing payment
          this.apiService.put<Payment>(`payments/${result.id}`, result).subscribe({
            next: () => {
              this.snackBar.open('Payment updated successfully', 'Close', { duration: 3000 });
              this.loadData();
            },
            error: (error) => {
              this.snackBar.open('Error updating payment', 'Close', { duration: 3000 });
              console.error('Error updating payment:', error);
            }
          });
        } else {
          // Create new payment
          this.apiService.post<Payment>('payments', result).subscribe({
            next: () => {
              this.snackBar.open('Payment created successfully', 'Close', { duration: 3000 });
              this.loadData();
            },
            error: (error) => {
              this.snackBar.open('Error creating payment', 'Close', { duration: 3000 });
              console.error('Error creating payment:', error);
            }
          });
        }
      }
    });
  }

  editPayment(payment: Payment): void {
    this.openPaymentDialog(payment);
  }

  deletePayment(payment: Payment): void {
    if (confirm('Are you sure you want to delete this payment?')) {
      this.apiService.delete<Payment>(`payments/${payment.id}`).subscribe({
        next: () => {
          this.snackBar.open('Payment deleted successfully', 'Close', { duration: 3000 });
          this.loadData();
        },
        error: (error) => {
          this.snackBar.open('Error deleting payment', 'Close', { duration: 3000 });
          console.error('Error deleting payment:', error);
        }
      });
    }
  }
} 