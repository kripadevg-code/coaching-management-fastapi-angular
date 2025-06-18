import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoachService } from '../../../services/coach.service';
import { FilterPipe } from '../../../pipes/filter.pipe';

export interface Coach {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  subject: string;
  status: 'active' | 'on-leave' | 'inactive';
  experience: number;
  qualification: string;
  bio: string;
  salary: number;
  studentCount: number;
  rating: number;
  joinedDate: string;
}

@Component({
  selector: 'app-coach-list',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './coach-list.component.html',
  styleUrl: './coach-list.component.css'
})
export class CoachListComponent implements OnInit {
  coaches: Coach[] = [];
  filteredCoaches: Coach[] = [];
  searchTerm = '';
  selectedStatus = 'all';
  selectedSubject = 'all';
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;
  showModal = false;
  modalMode: 'add' | 'edit' | 'view' = 'add';
  selectedCoach: Coach | null = null;
  showDeleteConfirm = false;
  coachToDelete: Coach | null = null;

  // Form data
  coachForm: Partial<Coach> = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    status: 'active',
    experience: 0,
    qualification: '',
    bio: '',
    salary: 0
  };

  subjects = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'English',
    'History',
    'Geography',
    'Economics',
    'Computer Science'
  ];

  constructor(private coachService: CoachService) {}

  ngOnInit(): void {
    this.loadCoaches();
  }

  loadCoaches(): void {
    this.coachService.getAllCoaches().subscribe(coaches => {
      this.coaches = coaches;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let filtered = [...this.coaches];

    if (this.searchTerm) {
      filtered = filtered.filter(coach =>
        coach.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        coach.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        coach.subject.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(coach => coach.status === this.selectedStatus);
    }

    if (this.selectedSubject !== 'all') {
      filtered = filtered.filter(coach => coach.subject === this.selectedSubject);
    }

    this.filteredCoaches = filtered;
    this.totalPages = Math.ceil(this.filteredCoaches.length / this.itemsPerPage);
    this.currentPage = 1;
  }

  getPaginatedCoaches(): Coach[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredCoaches.slice(startIndex, startIndex + this.itemsPerPage);
  }

  openModal(mode: 'add' | 'edit' | 'view', coach?: Coach): void {
    this.modalMode = mode;
    this.showModal = true;

    if (mode === 'add') {
      this.resetForm();
    } else if (coach) {
      this.selectedCoach = coach;
      this.coachForm = { ...coach };
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedCoach = null;
    this.resetForm();
  }

  resetForm(): void {
    this.coachForm = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      status: 'active',
      experience: 0,
      qualification: '',
      bio: '',
      salary: 0
    };
  }

  saveCoach(): void {
    if (this.modalMode === 'add') {
      this.coachService.addCoach(this.coachForm as Coach).subscribe(() => {
        this.loadCoaches();
        this.closeModal();
      });
    } else if (this.modalMode === 'edit' && this.selectedCoach) {
      this.coachService.updateCoach(this.selectedCoach.id, this.coachForm as Coach).subscribe(() => {
        this.loadCoaches();
        this.closeModal();
      });
    }
  }

  confirmDelete(coach: Coach): void {
    this.coachToDelete = coach;
    this.showDeleteConfirm = true;
  }

  deleteCoach(): void {
    if (this.coachToDelete) {
      this.coachService.deleteCoach(this.coachToDelete.id).subscribe(() => {
        this.loadCoaches();
        this.showDeleteConfirm = false;
        this.coachToDelete = null;
      });
    }
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.coachToDelete = null;
  }

  exportData(): void {
    const csvData = this.convertToCSV(this.filteredCoaches);
    this.downloadCSV(csvData, 'coaches.csv');
  }

  private convertToCSV(data: Coach[]): string {
    const headers = ['Name', 'Email', 'Phone', 'Subject', 'Experience', 'Status', 'Rating', 'Students'];
    const csvRows = [headers.join(',')];

    data.forEach(coach => {
      const row = [
        coach.name,
        coach.email,
        coach.phone,
        coach.subject,
        coach.experience,
        coach.status,
        coach.rating,
        coach.studentCount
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
    return `status-badge status-${status}`;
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

  getTotalClasses(): number {
    return this.coaches.reduce((total, coach) => total + coach.studentCount, 0);
  }

  getAverageRating(): string {
    if (this.coaches.length === 0) return '0.0';
    const avg = this.coaches.reduce((sum, coach) => sum + coach.rating, 0) / this.coaches.length;
    return avg.toFixed(1);
  }
}