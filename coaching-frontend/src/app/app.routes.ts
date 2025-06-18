import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'students',
    loadComponent: () => import('./features/students/students.component').then(m => m.StudentsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'courses',
    loadComponent: () => import('./features/courses/courses.component').then(m => m.CoursesComponent),
    canActivate: [authGuard]
  },
  {
    path: 'batches',
    loadComponent: () => import('./features/batches/batches.component').then(m => m.BatchesComponent),
    canActivate: [authGuard]
  },
  {
    path: 'teachers',
    loadComponent: () => import('./features/teachers/teachers.component').then(m => m.TeachersComponent),
    canActivate: [authGuard]
  },
  {
    path: 'enrollments',
    loadComponent: () => import('./features/enrollments/enrollments.component').then(m => m.EnrollmentsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'attendance',
    loadComponent: () => import('./features/attendance/attendance.component').then(m => m.AttendanceComponent),
    canActivate: [authGuard]
  },
  {
    path: 'exams',
    loadComponent: () => import('./features/exams/exams.component').then(m => m.ExamsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'fees',
    loadComponent: () => import('./features/fees/fees.component').then(m => m.FeesComponent),
    canActivate: [authGuard]
  },
  {
    path: 'users',
    loadComponent: () => import('./features/users/users.component').then(m => m.UsersComponent),
    canActivate: [() => roleGuard(['admin'])]
  },
  {
    path: 'coaching-centers',
    loadComponent: () => import('./features/coaching-centers/coaching-centers.component').then(m => m.CoachingCentersComponent),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
