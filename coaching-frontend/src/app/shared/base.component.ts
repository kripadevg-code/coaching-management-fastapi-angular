import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../core/services/api.service';

@Component({
  template: ''
})
export abstract class BaseComponent implements OnInit {
  loading = false;
  error: string | null = null;

  constructor(
    protected apiService: ApiService,
    protected snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadData();
  }

  protected abstract loadData(): void;

  protected showError(message: string) {
    this.error = message;
    this.snackBar.open(message, 'Close', {
      duration: 3000
    });
  }

  protected showSuccess(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 3000
    });
  }

  protected setLoading(loading: boolean) {
    this.loading = loading;
  }
} 