import { Routes } from '@angular/router';
import { LoginComponent } from './components/login.component';
import { SuperAdminLoginComponent } from './components/super-admin-login.component';
import { DashboardComponent } from './components/dashboard.component';
import { CoachListComponent } from './components/coaches/coach-list/coach-list.component';
import { StudentListComponent } from './components/students/student-list/student-list.component';
import { CourseListComponent } from './components/courses/course-list/course-list.component';
import { inject } from '@angular/core';
import { AuthService } from './services/auth.service';

const canActivateDashboard = () => {
  const auth = inject(AuthService);
  let isLogged = false;
  let isAdmin = false;
  auth.isLoggedIn().subscribe(val => isLogged = val).unsubscribe();
  isAdmin = auth.isAdmin();
  return (isLogged && isAdmin) ? true : ['/login'];
};

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'super-admin-login', component: SuperAdminLoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [canActivateDashboard] },
  { path: 'teachers', component: CoachListComponent, canActivate: [canActivateDashboard] },
  { path: 'students', component: StudentListComponent, canActivate: [canActivateDashboard] },
  { path: 'courses', component: CourseListComponent, canActivate: [canActivateDashboard] },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' }
];