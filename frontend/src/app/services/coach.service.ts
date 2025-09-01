
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Teacher {
  id: string;
  user_id: string;
  employee_id: string;
  specialization: string[];
  experience_years: number;
  phone: string;
  address: string;
  salary: number;
  coaching_center_id: string;
  qualification: string;
  bio: string;
  rating: number;
  student_count: number;
  is_active: boolean;
  created_at: string;
}

export interface TeacherCreate {
  user_id: string;
  employee_id: string;
  specialization: string[];
  experience_years: number;
  phone: string;
  address: string;
  salary: number;
  coaching_center_id: string;
  qualification: string;
  bio?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CoachService {
  private apiUrl = `${environment.apiUrl}/teachers`;
  private teachersSubject = new BehaviorSubject<Teacher[]>([]);



  constructor(private http: HttpClient) {}

  getAllCoaches(status?: string, subject?: string, search?: string): Observable<Teacher[]> {
    let params = new URLSearchParams();
    if (status) params.append('status', status);
    if (subject) params.append('subject', subject);
    if (search) params.append('search', search);
    
    return this.http.get<Teacher[]>(`${this.apiUrl}?${params.toString()}`).pipe(
      catchError(error => {
        console.error('Error fetching teachers:', error);
        return of([]);
      })
    );
  }

  getCoachById(id: string): Observable<Teacher> {
    return this.http.get<Teacher>(`${this.apiUrl}/${id}`);
  }

  addCoach(teacher: TeacherCreate): Observable<Teacher> {
    return this.http.post<Teacher>(this.apiUrl, teacher);
  }

  updateCoach(id: string, updatedTeacher: Partial<Teacher>): Observable<Teacher> {
    return this.http.put<Teacher>(`${this.apiUrl}/${id}`, updatedTeacher);
  }

  deleteCoach(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getCoachesByStatus(status: string): Observable<Teacher[]> {
    return this.getAllCoaches(status);
  }

  getCoachesBySubject(subject: string): Observable<Teacher[]> {
    return this.getAllCoaches(undefined, subject);
  }

  searchCoaches(query: string): Observable<Teacher[]> {
    return this.getAllCoaches(undefined, undefined, query);
  }

  getCoachStats(): Observable<{
    total: number;
    active: number;
    inactive: number;
    total_students: number;
    average_rating: number;
    total_salary: number;
  }> {
    return this.http.get<any>(`${this.apiUrl}/stats/overview`);
  }
}
