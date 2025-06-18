import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { ApiResponse, PaginatedResponse } from '../models/interfaces';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly API_URL = 'http://localhost:8000/api';
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    });
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = error.error?.message || error.message;
    }
    return throwError(() => new Error(errorMessage));
  }

  get<T>(endpoint: string, params?: any): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(`${this.API_URL}/${endpoint}`, {
      headers: this.getHeaders(),
      params
    }).pipe(catchError(this.handleError));
  }

  getPaginated<T>(endpoint: string, page: number = 1, limit: number = 10, params?: any): Observable<PaginatedResponse<T>> {
    return this.http.get<PaginatedResponse<T>>(`${this.API_URL}/${endpoint}`, {
      headers: this.getHeaders(),
      params: { page, limit, ...params }
    }).pipe(catchError(this.handleError));
  }

  post<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(`${this.API_URL}/${endpoint}`, data, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }

  put<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(`${this.API_URL}/${endpoint}`, data, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }

  delete<T>(endpoint: string): Observable<ApiResponse<T>> {
    return this.http.delete<ApiResponse<T>>(`${this.API_URL}/${endpoint}`, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }

  // Students
  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.API_URL}/students`);
  }

  getStudent(id: string): Observable<Student> {
    return this.http.get<Student>(`${this.API_URL}/students/${id}`);
  }

  createStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(`${this.API_URL}/students`, student);
  }

  updateStudent(id: string, student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.API_URL}/students/${id}`, student);
  }

  deleteStudent(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/students/${id}`);
  }

  // Teachers
  getTeachers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/teachers`);
  }

  getTeacher(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/teachers/${id}`);
  }

  createTeacher(teacher: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/teachers`, teacher);
  }

  updateTeacher(id: string, teacher: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/teachers/${id}`, teacher);
  }

  deleteTeacher(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/teachers/${id}`);
  }

  // Courses
  getCourses(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/courses`);
  }

  getCourse(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/courses/${id}`);
  }

  createCourse(course: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/courses`, course);
  }

  updateCourse(id: string, course: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/courses/${id}`, course);
  }

  deleteCourse(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/courses/${id}`);
  }

  // Batches
  getBatches(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/batches`);
  }

  getBatch(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/batches/${id}`);
  }

  createBatch(batch: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/batches`, batch);
  }

  updateBatch(id: string, batch: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/batches/${id}`, batch);
  }

  deleteBatch(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/batches/${id}`);
  }

  // Attendance
  getAttendance(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/attendance`);
  }

  getAttendanceByDate(date: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/attendance/date/${date}`);
  }

  markAttendance(attendance: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/attendance`, attendance);
  }

  updateAttendance(id: string, attendance: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/attendance/${id}`, attendance);
  }

  // Exams
  getExams(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/exams`);
  }

  getExam(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/exams/${id}`);
  }

  createExam(exam: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/exams`, exam);
  }

  updateExam(id: string, exam: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/exams/${id}`, exam);
  }

  deleteExam(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/exams/${id}`);
  }

  // Fees
  getFees(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/fees`);
  }

  getFee(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/fees/${id}`);
  }

  createFee(fee: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/fees`, fee);
  }

  updateFee(id: string, fee: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/fees/${id}`, fee);
  }

  deleteFee(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/fees/${id}`);
  }

  // Users
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/users`);
  }

  getUser(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/users/${id}`);
  }

  createUser(user: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/users`, user);
  }

  updateUser(id: string, user: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/users/${id}`, user);
  }

  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/users/${id}`);
  }

  // Coaching Centers
  getCoachingCenters(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/coaching-centers`);
  }

  getCoachingCenter(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/coaching-centers/${id}`);
  }

  createCoachingCenter(center: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/coaching-centers`, center);
  }

  updateCoachingCenter(id: string, center: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/coaching-centers/${id}`, center);
  }

  deleteCoachingCenter(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/coaching-centers/${id}`);
  }
} 