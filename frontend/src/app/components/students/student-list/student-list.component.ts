import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService, Student } from '../../../services/student.service';
import { FilterPipe } from '../../../pipes/filter.pipe';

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
  showModal = false;
  modalMode: 'add' | 'edit' | 'view' = 'add';
  selectedStudent: Student | null = null;
  showDeleteConfirm = false;
  studentToDelete: Student | null = null;
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;

  studentForm: any = {
    user_id: '',
    student_id: '',
    phone: '',
    address: '',
    coaching_center_id: ''
  };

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
    const status = this.selectedStatus !== 'all' ? this.selectedStatus : undefined;
    const search = this.searchTerm || undefined;
    
    this.studentService.getAllStudents(status, search).subscribe(students => {
      this.filteredStudents = students;
      this.totalPages = Math.ceil(this.filteredStudents.length / this.itemsPerPage);
      this.currentPage = 1;
    });
  }

  getPaginatedStudents(): Student[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredStudents.slice(startIndex, startIndex + this.itemsPerPage);
  }

  openModal(mode: 'add' | 'edit' | 'view', student?: Student): void {
    this.modalMode = mode;
    this.showModal = true;
    if (mode === 'edit' && student) {
      this.selectedStudent = student;
      this.studentForm = { ...student };
    } else {
      this.resetForm();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedStudent = null;
    this.resetForm();
  }

  resetForm(): void {
    this.studentForm = {
      user_id: '',
      student_id: '',
      phone: '',
      address: '',
      coaching_center_id: ''
    };
  }

  saveStudent(): void {
    if (this.modalMode === 'add') {
      this.studentService.addStudent(this.studentForm).subscribe(() => {
        this.loadStudents();
        this.closeModal();
      });
    } else if (this.modalMode === 'edit' && this.selectedStudent) {
      this.studentService.updateStudent(this.selectedStudent.id, this.studentForm).subscribe(() => {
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

  getStatusClass(isActive: boolean): string {
    return isActive ? 'status-badge status-active' : 'status-badge status-inactive';
  }

  getTotalEnrollments(): number {
    return this.students.length;
  }

  exportData(): void {
    const csvData = this.convertToCSV(this.filteredStudents);
    this.downloadCSV(csvData, 'students.csv');
  }

  private convertToCSV(data: Student[]): string {
    const headers = ['Student ID', 'User ID', 'Phone', 'Address', 'Status'];
    const csvRows = [headers.join(',')];

    data.forEach(student => {
      const row = [
        student.student_id,
        student.user_id,
        student.phone,
        student.address,
        student.is_active ? 'Active' : 'Inactive'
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
}