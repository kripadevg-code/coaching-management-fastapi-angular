import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totals: {
    students: number;
    teachers: number;
    courses: number;
    batches: number;
  };
  active: {
    students: number;
    teachers: number;
    courses: number;
    batches: number;
  };
  recent_activity: {
    new_students: number;
    new_teachers: number;
    new_batches: number;
  };
  attendance: {
    total_records: number;
    present_count: number;
    attendance_rate: number;
  };
  fees: {
    total_invoices: number;
    paid_invoices: number;
    pending_invoices: number;
    recent_revenue: number;
  };
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private apiUrl = 'http://localhost:8000/api/dashboard';

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`);
  }

  getRecentEnrollments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/recent-enrollments`);
  }

  getUpcomingBatches(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/upcoming-batches`);
  }
}