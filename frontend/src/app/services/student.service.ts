
import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';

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

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  private nextId = 100;

  private mockStudents: Student[] = [
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul.sharma@email.com',
      phone: '+91 98765 43210',
      avatar: 'https://via.placeholder.com/40',
      course: 'JEE Preparation',
      status: 'active',
      enrolledDate: '2024-01-15',
      dateOfBirth: '2006-03-20',
      address: '123 Park Street, Mumbai, Maharashtra',
      parentName: 'Suresh Sharma',
      parentPhone: '+91 98765 43200',
      emergencyContact: '+91 98765 43201',
      fees: {
        total: 50000,
        paid: 30000,
        pending: 20000,
        dueDate: '2024-02-15'
      },
      performance: {
        attendance: 92,
        tests: 85,
        assignments: 88,
        overall: 88
      },
      notes: ['Excellent in mathematics', 'Needs improvement in physics']
    },
    {
      id: 2,
      name: 'Priya Patel',
      email: 'priya.patel@email.com',
      phone: '+91 98765 43211',
      avatar: 'https://via.placeholder.com/40',
      course: 'NEET Coaching',
      status: 'active',
      enrolledDate: '2024-01-12',
      dateOfBirth: '2006-07-15',
      address: '456 Garden Road, Ahmedabad, Gujarat',
      parentName: 'Kishore Patel',
      parentPhone: '+91 98765 43202',
      emergencyContact: '+91 98765 43203',
      fees: {
        total: 45000,
        paid: 45000,
        pending: 0,
        dueDate: '2024-01-12'
      },
      performance: {
        attendance: 95,
        tests: 92,
        assignments: 90,
        overall: 92
      },
      notes: ['Outstanding student', 'Regular attendance']
    },
    {
      id: 3,
      name: 'Amit Kumar',
      email: 'amit.kumar@email.com',
      phone: '+91 98765 43212',
      avatar: 'https://via.placeholder.com/40',
      course: 'CAT Preparation',
      status: 'pending',
      enrolledDate: '2024-01-10',
      dateOfBirth: '2001-11-08',
      address: '789 MG Road, Bangalore, Karnataka',
      parentName: 'Rajesh Kumar',
      parentPhone: '+91 98765 43204',
      emergencyContact: '+91 98765 43205',
      fees: {
        total: 35000,
        paid: 10000,
        pending: 25000,
        dueDate: '2024-02-10'
      },
      performance: {
        attendance: 78,
        tests: 72,
        assignments: 75,
        overall: 75
      },
      notes: ['Working professional', 'Weekend classes only']
    },
    {
      id: 4,
      name: 'Sneha Singh',
      email: 'sneha.singh@email.com',
      phone: '+91 98765 43213',
      avatar: 'https://via.placeholder.com/40',
      course: 'UPSC Coaching',
      status: 'active',
      enrolledDate: '2024-01-08',
      dateOfBirth: '1998-05-25',
      address: '321 Civil Lines, Delhi',
      parentName: 'Dr. Vikram Singh',
      parentPhone: '+91 98765 43206',
      emergencyContact: '+91 98765 43207',
      fees: {
        total: 60000,
        paid: 40000,
        pending: 20000,
        dueDate: '2024-03-08'
      },
      performance: {
        attendance: 88,
        tests: 82,
        assignments: 85,
        overall: 85
      },
      notes: ['Graduate student', 'Good analytical skills']
    },
    {
      id: 5,
      name: 'Arjun Mehta',
      email: 'arjun.mehta@email.com',
      phone: '+91 98765 43214',
      avatar: 'https://via.placeholder.com/40',
      course: 'Class 10 Foundation',
      status: 'active',
      enrolledDate: '2024-01-05',
      dateOfBirth: '2009-12-10',
      address: '654 Lake View, Pune, Maharashtra',
      parentName: 'Deepak Mehta',
      parentPhone: '+91 98765 43208',
      emergencyContact: '+91 98765 43209',
      fees: {
        total: 25000,
        paid: 25000,
        pending: 0,
        dueDate: '2024-01-05'
      },
      performance: {
        attendance: 96,
        tests: 89,
        assignments: 92,
        overall: 92
      },
      notes: ['Bright student', 'Loves mathematics']
    },
    {
      id: 6,
      name: 'Kavya Reddy',
      email: 'kavya.reddy@email.com',
      phone: '+91 98765 43215',
      avatar: 'https://via.placeholder.com/40',
      course: 'Class 12 Boards',
      status: 'inactive',
      enrolledDate: '2023-12-20',
      dateOfBirth: '2006-09-18',
      address: '987 Tech City, Hyderabad, Telangana',
      parentName: 'Srinivas Reddy',
      parentPhone: '+91 98765 43210',
      emergencyContact: '+91 98765 43211',
      fees: {
        total: 30000,
        paid: 15000,
        pending: 15000,
        dueDate: '2024-01-20'
      },
      performance: {
        attendance: 65,
        tests: 70,
        assignments: 68,
        overall: 68
      },
      notes: ['Needs motivation', 'Irregular attendance']
    }
  ];

  constructor() {
    this.studentsSubject.next(this.mockStudents);
  }

  getAllStudents(): Observable<Student[]> {
    return this.studentsSubject.asObservable().pipe(delay(300));
  }

  getStudentById(id: number): Observable<Student | undefined> {
    return this.studentsSubject.asObservable().pipe(
      map(students => students.find(student => student.id === id)),
      delay(300)
    );
  }

  addStudent(student: Partial<Student>): Observable<Student> {
    const newStudent: Student = {
      id: this.nextId++,
      name: student.name || '',
      email: student.email || '',
      phone: student.phone || '',
      avatar: student.avatar || 'https://via.placeholder.com/40',
      course: student.course || '',
      status: student.status || 'pending',
      enrolledDate: new Date().toISOString().split('T')[0],
      dateOfBirth: student.dateOfBirth || '',
      address: student.address || '',
      parentName: student.parentName || '',
      parentPhone: student.parentPhone || '',
      emergencyContact: student.emergencyContact || '',
      fees: {
        total: 0,
        paid: 0,
        pending: 0,
        dueDate: ''
      },
      performance: {
        attendance: 0,
        tests: 0,
        assignments: 0,
        overall: 0
      },
      notes: student.notes || []
    };

    const currentStudents = this.studentsSubject.value;
    this.studentsSubject.next([...currentStudents, newStudent]);
    
    return of(newStudent).pipe(delay(500));
  }

  updateStudent(id: number, updatedStudent: Partial<Student>): Observable<Student> {
    const currentStudents = this.studentsSubject.value;
    const studentIndex = currentStudents.findIndex(student => student.id === id);
    
    if (studentIndex !== -1) {
      const updated = { ...currentStudents[studentIndex], ...updatedStudent };
      currentStudents[studentIndex] = updated;
      this.studentsSubject.next([...currentStudents]);
      return of(updated).pipe(delay(500));
    }
    
    throw new Error('Student not found');
  }

  deleteStudent(id: number): Observable<boolean> {
    const currentStudents = this.studentsSubject.value;
    const filteredStudents = currentStudents.filter(student => student.id !== id);
    this.studentsSubject.next(filteredStudents);
    
    return of(true).pipe(delay(500));
  }

  getStudentsByStatus(status: string): Observable<Student[]> {
    return this.studentsSubject.asObservable().pipe(
      map(students => students.filter(student => student.status === status)),
      delay(300)
    );
  }

  getStudentsByCourse(course: string): Observable<Student[]> {
    return this.studentsSubject.asObservable().pipe(
      map(students => students.filter(student => student.course === course)),
      delay(300)
    );
  }

  searchStudents(query: string): Observable<Student[]> {
    return this.studentsSubject.asObservable().pipe(
      map(students => students.filter(student =>
        student.name.toLowerCase().includes(query.toLowerCase()) ||
        student.email.toLowerCase().includes(query.toLowerCase()) ||
        student.phone.includes(query)
      )),
      delay(300)
    );
  }

  updateStudentPerformance(id: number, performance: Partial<Student['performance']>): Observable<Student> {
    const currentStudents = this.studentsSubject.value;
    const studentIndex = currentStudents.findIndex(student => student.id === id);
    
    if (studentIndex !== -1) {
      const student = currentStudents[studentIndex];
      const updatedPerformance = { ...student.performance, ...performance };
      const updated = { ...student, performance: updatedPerformance };
      currentStudents[studentIndex] = updated;
      this.studentsSubject.next([...currentStudents]);
      return of(updated).pipe(delay(500));
    }
    
    throw new Error('Student not found');
  }

  updateStudentFees(id: number, fees: Partial<Student['fees']>): Observable<Student> {
    const currentStudents = this.studentsSubject.value;
    const studentIndex = currentStudents.findIndex(student => student.id === id);
    
    if (studentIndex !== -1) {
      const student = currentStudents[studentIndex];
      const updatedFees = { ...student.fees, ...fees };
      const updated = { ...student, fees: updatedFees };
      currentStudents[studentIndex] = updated;
      this.studentsSubject.next([...currentStudents]);
      return of(updated).pipe(delay(500));
    }
    
    throw new Error('Student not found');
  }

  addStudentNote(id: number, note: string): Observable<Student> {
    const currentStudents = this.studentsSubject.value;
    const studentIndex = currentStudents.findIndex(student => student.id === id);
    
    if (studentIndex !== -1) {
      const student = currentStudents[studentIndex];
      const updatedNotes = [...student.notes, note];
      const updated = { ...student, notes: updatedNotes };
      currentStudents[studentIndex] = updated;
      this.studentsSubject.next([...currentStudents]);
      return of(updated).pipe(delay(500));
    }
    
    throw new Error('Student not found');
  }

  getStudentStats(): Observable<{
    total: number;
    active: number;
    pending: number;
    inactive: number;
    totalFees: number;
    paidFees: number;
    pendingFees: number;
  }> {
    return this.studentsSubject.asObservable().pipe(
      map(students => {
        const total = students.length;
        const active = students.filter(s => s.status === 'active').length;
        const pending = students.filter(s => s.status === 'pending').length;
        const inactive = students.filter(s => s.status === 'inactive').length;
        const totalFees = students.reduce((sum, s) => sum + s.fees.total, 0);
        const paidFees = students.reduce((sum, s) => sum + s.fees.paid, 0);
        const pendingFees = students.reduce((sum, s) => sum + s.fees.pending, 0);

        return {
          total,
          active,
          pending,
          inactive,
          totalFees,
          paidFees,
          pendingFees
        };
      }),
      delay(300)
    );
  }
}
