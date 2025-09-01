import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../../pipes/filter.pipe';

export interface Course {
  id: string;
  name: string;
  description: string;
  duration: number;
  fee: number;
  is_active: boolean;
  created_at: string;
}

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  searchTerm = '';
  selectedStatus = 'all';
  showModal = false;
  modalMode: 'add' | 'edit' | 'view' = 'add';
  selectedCourse: Course | null = null;
  showDeleteConfirm = false;
  courseToDelete: Course | null = null;
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;

  courseForm: any = {
    name: '',
    description: '',
    duration: 0,
    fee: 0
  };

  constructor() {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courses = [
      {
        id: '1',
        name: 'Mathematics Foundation',
        description: 'Basic mathematics course',
        duration: 6,
        fee: 5000,
        is_active: true,
        created_at: new Date().toISOString()
      }
    ];
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredCourses = this.courses.filter(course => {
      const matchesSearch = !this.searchTerm || 
        course.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = this.selectedStatus === 'all' || 
        (this.selectedStatus === 'active' && course.is_active) ||
        (this.selectedStatus === 'inactive' && !course.is_active);
      
      return matchesSearch && matchesStatus;
    });
    
    this.totalPages = Math.ceil(this.filteredCourses.length / this.itemsPerPage);
    this.currentPage = 1;
  }

  getPaginatedCourses(): Course[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredCourses.slice(startIndex, startIndex + this.itemsPerPage);
  }

  openModal(mode: 'add' | 'edit' | 'view', course?: Course): void {
    this.modalMode = mode;
    this.showModal = true;
    if (mode === 'edit' && course) {
      this.selectedCourse = course;
      this.courseForm = { ...course };
    } else if (mode === 'view' && course) {
      this.selectedCourse = course;
    } else {
      this.resetForm();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedCourse = null;
    this.resetForm();
  }

  resetForm(): void {
    this.courseForm = {
      name: '',
      description: '',
      duration: 0,
      fee: 0
    };
  }

  saveCourse(): void {
    if (this.modalMode === 'add') {
      const newCourse: Course = {
        id: Date.now().toString(),
        ...this.courseForm,
        is_active: true,
        created_at: new Date().toISOString()
      };
      this.courses.push(newCourse);
    } else if (this.modalMode === 'edit' && this.selectedCourse) {
      const index = this.courses.findIndex(c => c.id === this.selectedCourse!.id);
      if (index !== -1) {
        this.courses[index] = { ...this.courses[index], ...this.courseForm };
      }
    }
    this.applyFilters();
    this.closeModal();
  }

  confirmDelete(course: Course): void {
    this.courseToDelete = course;
    this.showDeleteConfirm = true;
  }

  deleteCourse(): void {
    if (this.courseToDelete) {
      this.courses = this.courses.filter(c => c.id !== this.courseToDelete!.id);
      this.applyFilters();
      this.showDeleteConfirm = false;
      this.courseToDelete = null;
    }
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.courseToDelete = null;
  }

  getStatusClass(isActive: boolean): string {
    return isActive ? 'status-badge status-active' : 'status-badge status-inactive';
  }

  exportData(): void {
    const csvData = this.convertToCSV(this.filteredCourses);
    this.downloadCSV(csvData, 'courses.csv');
  }

  private convertToCSV(data: Course[]): string {
    const headers = ['Name', 'Description', 'Duration', 'Fee', 'Status'];
    const csvRows = [headers.join(',')];

    data.forEach(course => {
      const row = [
        course.name,
        course.description,
        course.duration,
        course.fee,
        course.is_active ? 'Active' : 'Inactive'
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