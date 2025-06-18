import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  template: `
    <div class="dialog-container">
      <h2 mat-dialog-title>{{data.title}}</h2>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <mat-dialog-content>
          <ng-container *ngFor="let field of data.fields">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>{{field.label}}</mat-label>
              <ng-container [ngSwitch]="field.type">
                <input *ngSwitchCase="'text'" matInput [formControlName]="field.name">
                <input *ngSwitchCase="'number'" matInput type="number" [formControlName]="field.name">
                <input *ngSwitchCase="'email'" matInput type="email" [formControlName]="field.name">
                <input *ngSwitchCase="'date'" matInput [formControlName]="field.name" [matDatepicker]="picker">
                <mat-datepicker-toggle *ngSwitchCase="'date'" matSuffix [for]="picker"></mat-datepicker-toggle>
                <mat-datepicker #picker></mat-datepicker>
                <mat-select *ngSwitchCase="'select'" [formControlName]="field.name">
                  <mat-option *ngFor="let option of field.options" [value]="option.value">
                    {{option.label}}
                  </mat-option>
                </mat-select>
                <textarea *ngSwitchCase="'textarea'" matInput [formControlName]="field.name" rows="3"></textarea>
              </ng-container>
              <mat-error *ngIf="form.get(field.name)?.hasError('required')">
                {{field.label}} is required
              </mat-error>
              <mat-error *ngIf="form.get(field.name)?.hasError('email')">
                Please enter a valid email address
              </mat-error>
            </mat-form-field>
          </ng-container>
        </mat-dialog-content>

        <mat-dialog-actions align="end">
          <button mat-button type="button" (click)="onCancel()">Cancel</button>
          <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
            {{data.submitText || 'Submit'}}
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
export class DialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<DialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      title: string;
      fields: Array<{
        name: string;
        label: string;
        type: string;
        options?: Array<{ value: any; label: string }>;
      }>;
      submitText?: string;
      initialData?: any;
    }
  ) {
    const group: any = {};
    this.data.fields.forEach(field => {
      group[field.name] = ['', Validators.required];
    });
    this.form = this.fb.group(group);

    if (this.data.initialData) {
      this.form.patchValue(this.data.initialData);
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
} 