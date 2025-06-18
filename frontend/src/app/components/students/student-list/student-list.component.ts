import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../../services/student.service';
import { FilterPipe } from '../../../pipes/filter.pipe';

export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  course: string;
  status: 'active' | 'pending' | 'inactive';
  enrolledDate: string;
  dateOfBirth: string;
  address: string;
  parentName: string;
  parentPhone: string;
  emergencyContact: string;
  fees: {
    total: number;
    paid: number;
    pending: number;
    dueDate: string;
  };
  performance: {
    attendance: number;
    tests: number;
    assignments: number;
    overall: number;
  };
  notes: string[];
}

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchTerm = '';
  selectedStatus = 'all';
  selectedCourse = 'all';
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;
  showModal = false;
  modalMode: 'add' | 'edit' | 'view' = 'add';
  selectedStudent: Student | null = null;
  showDeleteConfirm = false;
  studentToDelete: Student | null = null;

  // Form data
  studentForm: Partial<Student> = {
    name: '',
    email: '',
    phone: '',
    course: '',
    status: 'pending',
    dateOfBirth: '',
    address: '',
    parentName: '',
    parentPhone: '',
    emergencyContact: '',
    notes: []
  };

  courses = [
    'JEE Preparation',
    'NEET Coaching',
    'CAT Preparation',
    'UPSC Coaching',
    'Class 10 Foundation',
    'Class 12 Boards'
  ];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAllStudents().subscribe(students => {
      this.students = students;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let filtered = [...this.students];

    if (this.searchTerm) {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        student.phone.includes(this.searchTerm)
      );
    }

    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(student => student.status === this.selectedStatus);
    }

    if (this.selectedCourse !== 'all') {
      filtered = filtered.filter(student => student.course === this.selectedCourse);
    }

    this.filteredStudents = filtered;
    this.totalPages = Math.ceil(this.filteredStudents.length / this.itemsPerPage);
    this.currentPage = 1;
  }

  getPaginatedStudents(): Student[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredStudents.slice(startIndex, startIndex + this.itemsPerPage);
  }

  openModal(mode: 'add' | 'edit' | 'view', student?: Student): void {
    this.modalMode = mode;
    this.showModal = true;
    
    if (mode === 'add') {
      this.resetForm();
    } else if (student) {
      this.selectedStudent = student;
      this.studentForm = { ...student };
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedStudent = null;
    this.resetForm();
  }

  resetForm(): void {
    this.studentForm = {
      name: '',
      email: '',
      phone: '',
      course: '',
      status: 'pending',
      dateOfBirth: '',
      address: '',
      parentName: '',
      parentPhone: '',
      emergencyContact: '',
      notes: []
    };
  }

  saveStudent(): void {
    if (this.modalMode === 'add') {
      this.studentService.addStudent(this.studentForm as Student).subscribe(() => {
        this.loadStudents();
        this.closeModal();
      });
    } else if (this.modalMode === 'edit' && this.selectedStudent) {
      this.studentService.updateStudent(this.selectedStudent.id, this.studentForm as Student).subscribe(() => {
        this.loadStudents();
        this.closeModal();
      });
    }
  }

  confirmDelete(student: Student): void {
    this.studentToDelete = student;
    this.showDeleteConfirm = true;
  }

  deleteStudent(): void {
    if (this.studentToDelete) {
      this.studentService.deleteStudent(this.studentToDelete.id).subscribe(() => {
        this.loadStudents();
        this.showDeleteConfirm = false;
        this.studentToDelete = null;
      });
    }
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.studentToDelete = null;
  }

  updateStatus(student: Student, event: Event): void {
    const target = event.target as HTMLSelectElement;
    const newStatus = target.value;
    const updatedStudent = { ...student, status: newStatus as 'active' | 'pending' | 'inactive' };
    this.studentService.updateStudent(student.id, updatedStudent).subscribe(() => {
      this.loadStudents();
    });
  }

  exportData(): void {
    const csvData = this.convertToCSV(this.filteredStudents);
    this.downloadCSV(csvData, 'students.csv');
  }

  private convertToCSV(data: Student[]): string {
    const headers = ['Name', 'Email', 'Phone', 'Course', 'Status', 'Enrolled Date', 'Parent Name', 'Parent Phone'];
    const csvRows = [headers.join(',')];
    
    data.forEach(student => {
      const row = [
        student.name,
        student.email,
        student.phone,
        student.course,
        student.status,
        student.enrolledDate,
        student.parentName,
        student.parentPhone
      ];
      csvRows.push(row.join(','));
    });
    
    return csvRows.join('\n');
  }

  private downloadCSV(csvData: string, filename: string): void {
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active': return 'status-active';
      case 'pending': return 'status-pending';
      case 'inactive': return 'status-inactive';
      default: return '';
    }
  }

  getPerformanceColor(score: number): string {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
  }

  getPendingFeesDisplay(): string {
    const totalPending = this.students.reduce((sum, s) => sum + (s.fees?.pending || 0), 0);
    return '₹' + (totalPending / 1000).toFixed(1) + 'K';
  }
}
