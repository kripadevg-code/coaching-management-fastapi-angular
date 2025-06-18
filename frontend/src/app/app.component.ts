
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { HeaderComponent } from './components/header/header.component';
import { StudentListComponent } from './components/students/student-list/student-list.component';
import { CoachListComponent } from './components/coaches/coach-list/coach-list.component';
import { ThemeService } from './services/theme.service';

interface StatCard {
  title: string;
  value: string;
  icon: string;
  change: string;
  changeType: 'positive' | 'negative';
  color: 'primary' | 'success' | 'warning' | 'danger';
}

interface Student {
  id: number;
  name: string;
  avatar: string;
  course: string;
  status: 'active' | 'pending' | 'inactive';
  enrolledDate: string;
  email: string;
  phone: string;
}

interface QuickAction {
  label: string;
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'info';
  action: string;
}

interface Activity {
  id: number;
  message: string;
  time: string;
  type: 'success' | 'info' | 'warning' | 'primary';
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent, HeaderComponent, StudentListComponent, CoachListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'CoachHub Admin';
  currentView = 'dashboard';
  
  // Dashboard Data
  statCards: StatCard[] = [
    {
      title: 'Total Students',
      value: '1,234',
      icon: 'users',
      change: '+12%',
      changeType: 'positive',
      color: 'primary'
    },
    {
      title: 'Active Coaches',
      value: '67',
      icon: 'teacher',
      change: '+8%',
      changeType: 'positive',
      color: 'success'
    },
    {
      title: 'Total Courses',
      value: '45',
      icon: 'courses',
      change: '+5%',
      changeType: 'positive',
      color: 'warning'
    },
    {
      title: 'Monthly Revenue',
      value: '₹2.5L',
      icon: 'payments',
      change: '+15%',
      changeType: 'positive',
      color: 'danger'
    }
  ];

  recentStudents: Student[] = [
    {
      id: 1,
      name: 'Rahul Sharma',
      avatar: 'https://via.placeholder.com/32',
      course: 'JEE Preparation',
      status: 'active',
      enrolledDate: '2024-01-15',
      email: 'rahul.sharma@email.com',
      phone: '+91 98765 43210'
    },
    {
      id: 2,
      name: 'Priya Patel',
      avatar: 'https://via.placeholder.com/32',
      course: 'NEET Coaching',
      status: 'active',
      enrolledDate: '2024-01-12',
      email: 'priya.patel@email.com',
      phone: '+91 98765 43211'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      avatar: 'https://via.placeholder.com/32',
      course: 'CAT Preparation',
      status: 'pending',
      enrolledDate: '2024-01-10',
      email: 'amit.kumar@email.com',
      phone: '+91 98765 43212'
    },
    {
      id: 4,
      name: 'Sneha Singh',
      avatar: 'https://via.placeholder.com/32',
      course: 'UPSC Coaching',
      status: 'active',
      enrolledDate: '2024-01-08',
      email: 'sneha.singh@email.com',
      phone: '+91 98765 43213'
    }
  ];

  quickActions: QuickAction[] = [
    {
      label: 'Add Student',
      icon: 'users',
      color: 'primary',
      action: 'add-student'
    },
    {
      label: 'Add Coach',
      icon: 'teacher',
      color: 'success',
      action: 'add-coach'
    },
    {
      label: 'New Course',
      icon: 'courses',
      color: 'warning',
      action: 'new-course'
    },
    {
      label: 'Generate Report',
      icon: 'reports',
      color: 'info',
      action: 'generate-report'
    }
  ];

  recentActivities: Activity[] = [
    {
      id: 1,
      message: 'New student enrolled in JEE Preparation',
      time: '2 minutes ago',
      type: 'success',
      icon: '✓'
    },
    {
      id: 2,
      message: 'Course schedule updated for NEET batch',
      time: '15 minutes ago',
      type: 'info',
      icon: '📝'
    },
    {
      id: 3,
      message: 'Payment reminder sent to 5 students',
      time: '1 hour ago',
      type: 'warning',
      icon: '⚠️'
    },
    {
      id: 4,
      message: 'New coach profile created',
      time: '3 hours ago',
      type: 'primary',
      icon: '👨‍🏫'
    },
    {
      id: 5,
      message: 'Monthly report generated successfully',
      time: '5 hours ago',
      type: 'success',
      icon: '📊'
    }
  ];

  // Chart data for performance overview
  chartData = [
    { day: 'Mon', value: 60 },
    { day: 'Tue', value: 80 },
    { day: 'Wed', value: 45 },
    { day: 'Thu', value: 70 },
    { day: 'Fri', value: 90 },
    { day: 'Sat', value: 55 },
    { day: 'Sun', value: 75 }
  ];

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    // Initialize theme
    this.themeService.currentTheme$.subscribe(theme => {
      console.log('Theme changed to:', theme);
    });
  }

  onMenuItemClick(menuId: string): void {
    this.currentView = menuId;
    console.log('Navigating to:', menuId);
    // Here you would implement routing or view switching logic
  }

  onThemeChange(themeName: string): void {
    console.log('Theme changed to:', themeName);
  }

  onSidebarToggle(): void {
    // Handle mobile sidebar toggle
    console.log('Sidebar toggle triggered');
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      sidebar.classList.toggle('mobile-open');
    }
  }

  onQuickAction(action: string): void {
    console.log('Quick action triggered:', action);
    // Implement quick action handlers
    switch (action) {
      case 'add-student':
        this.handleAddStudent();
        break;
      case 'add-coach':
        this.handleAddCoach();
        break;
      case 'new-course':
        this.handleNewCourse();
        break;
      case 'generate-report':
        this.handleGenerateReport();
        break;
    }
  }

  private handleAddStudent(): void {
    console.log('Opening add student modal/form');
    // Implement add student functionality
  }

  private handleAddCoach(): void {
    console.log('Opening add coach modal/form');
    // Implement add coach functionality
  }

  private handleNewCourse(): void {
    console.log('Opening new course modal/form');
    // Implement new course functionality
  }

  private handleGenerateReport(): void {
    console.log('Generating report');
    // Implement report generation
  }

  editStudent(student: Student): void {
    console.log('Editing student:', student);
    // Implement edit student functionality
  }

  deleteStudent(student: Student): void {
    console.log('Deleting student:', student);
    // Implement delete student functionality
    if (confirm(`Are you sure you want to delete ${student.name}?`)) {
      this.recentStudents = this.recentStudents.filter(s => s.id !== student.id);
    }
  }

  getStatusClass(status: string): string {
    return `status ${status}`;
  }
}
