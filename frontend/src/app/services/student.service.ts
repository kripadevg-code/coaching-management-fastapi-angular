import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Student {
  id: string;
  user_id: string;
  student_id: string;
  phone: string;
  address: string;
  coaching_center_id: string;
  is_active: boolean;
  created_at: string;
}

export interface StudentCreate {
  user_id: string;
  student_id: string;
  phone: string;
  address: string;
  coaching_center_id: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = `${environment.apiUrl}/students`;

  constructor(private http: HttpClient) {}

  getAllStudents(status?: string, search?: string): Observable<Student[]> {
    let params = new URLSearchParams();
    if (status) params.append('status', status);
    if (search) params.append('search', search);
    
    return this.http.get<Student[]>(`${this.apiUrl}?${params.toString()}`).pipe(
      catchError(error => {
        console.error('Error fetching students:', error);
        return of([]);
      })
    );
  }

  getStudentById(id: string): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}/${id}`);
  }

  addStudent(student: StudentCreate): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  updateStudent(id: string, student: Partial<Student>): Observable<Student> {
    return this.http.put<Student>(`${this.apiUrl}/${id}`, student);
  }

  deleteStudent(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getStudentStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats/overview`);
  }
}