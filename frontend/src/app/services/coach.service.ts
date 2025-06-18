
import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';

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

@Injectable({
  providedIn: 'root'
})
export class CoachService {
  private coachesSubject = new BehaviorSubject<Coach[]>([]);
  private nextId = 100;

  private mockCoaches: Coach[] = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      email: 'rajesh.kumar@coachhub.com',
      phone: '+91 98765 11111',
      avatar: 'https://via.placeholder.com/40',
      subject: 'Mathematics',
      status: 'active',
      experience: 15,
      qualification: 'PhD in Mathematics',
      bio: 'Experienced mathematics professor with expertise in advanced calculus and algebra.',
      salary: 80000,
      studentCount: 45,
      rating: 4.8,
      joinedDate: '2020-01-15'
    },
    {
      id: 2,
      name: 'Dr. Priya Sharma',
      email: 'priya.sharma@coachhub.com',
      phone: '+91 98765 22222',
      avatar: 'https://via.placeholder.com/40',
      subject: 'Physics',
      status: 'active',
      experience: 12,
      qualification: 'PhD in Physics',
      bio: 'Physics expert specializing in quantum mechanics and thermodynamics.',
      salary: 75000,
      studentCount: 38,
      rating: 4.9,
      joinedDate: '2021-03-10'
    },
    {
      id: 3,
      name: 'Prof. Anita Desai',
      email: 'anita.desai@coachhub.com',
      phone: '+91 98765 33333',
      avatar: 'https://via.placeholder.com/40',
      subject: 'Chemistry',
      status: 'active',
      experience: 18,
      qualification: 'MSc Chemistry, PhD in Organic Chemistry',
      bio: 'Chemistry expert with focus on organic and inorganic chemistry.',
      salary: 85000,
      studentCount: 42,
      rating: 4.7,
      joinedDate: '2019-08-20'
    },
    {
      id: 4,
      name: 'Dr. Vikram Singh',
      email: 'vikram.singh@coachhub.com',
      phone: '+91 98765 44444',
      avatar: 'https://via.placeholder.com/40',
      subject: 'Biology',
      status: 'on-leave',
      experience: 10,
      qualification: 'PhD in Biology',
      bio: 'Biology specialist with expertise in cell biology and genetics.',
      salary: 70000,
      studentCount: 35,
      rating: 4.6,
      joinedDate: '2022-01-05'
    },
    {
      id: 5,
      name: 'Ms. Kavya Reddy',
      email: 'kavya.reddy@coachhub.com',
      phone: '+91 98765 55555',
      avatar: 'https://via.placeholder.com/40',
      subject: 'English',
      status: 'active',
      experience: 8,
      qualification: 'MA English Literature',
      bio: 'English literature expert with focus on modern and contemporary literature.',
      salary: 60000,
      studentCount: 50,
      rating: 4.5,
      joinedDate: '2023-02-15'
    },
    {
      id: 6,
      name: 'Prof. Arjun Mehta',
      email: 'arjun.mehta@coachhub.com',
      phone: '+91 98765 66666',
      avatar: 'https://via.placeholder.com/40',
      subject: 'Computer Science',
      status: 'inactive',
      experience: 5,
      qualification: 'BTech Computer Science, MTech AI',
      bio: 'Computer science expert specializing in algorithms and data structures.',
      salary: 65000,
      studentCount: 25,
      rating: 4.3,
      joinedDate: '2023-06-01'
    }
  ];

  constructor() {
    this.coachesSubject.next(this.mockCoaches);
  }

  getAllCoaches(): Observable<Coach[]> {
    return this.coachesSubject.asObservable().pipe(delay(300));
  }

  getCoachById(id: number): Observable<Coach | undefined> {
    return this.coachesSubject.asObservable().pipe(
      map(coaches => coaches.find(coach => coach.id === id)),
      delay(300)
    );
  }

  addCoach(coach: Partial<Coach>): Observable<Coach> {
    const newCoach: Coach = {
      id: this.nextId++,
      name: coach.name || '',
      email: coach.email || '',
      phone: coach.phone || '',
      avatar: coach.avatar || 'https://via.placeholder.com/40',
      subject: coach.subject || '',
      status: coach.status || 'active',
      experience: coach.experience || 0,
      qualification: coach.qualification || '',
      bio: coach.bio || '',
      salary: coach.salary || 0,
      studentCount: 0,
      rating: 0,
      joinedDate: new Date().toISOString().split('T')[0]
    };

    const currentCoaches = this.coachesSubject.value;
    this.coachesSubject.next([...currentCoaches, newCoach]);
    
    return of(newCoach).pipe(delay(500));
  }

  updateCoach(id: number, updatedCoach: Partial<Coach>): Observable<Coach> {
    const currentCoaches = this.coachesSubject.value;
    const coachIndex = currentCoaches.findIndex(coach => coach.id === id);
    
    if (coachIndex !== -1) {
      const updated = { ...currentCoaches[coachIndex], ...updatedCoach };
      currentCoaches[coachIndex] = updated;
      this.coachesSubject.next([...currentCoaches]);
      return of(updated).pipe(delay(500));
    }
    
    throw new Error('Coach not found');
  }

  deleteCoach(id: number): Observable<boolean> {
    const currentCoaches = this.coachesSubject.value;
    const filteredCoaches = currentCoaches.filter(coach => coach.id !== id);
    this.coachesSubject.next(filteredCoaches);
    
    return of(true).pipe(delay(500));
  }

  getCoachesByStatus(status: string): Observable<Coach[]> {
    return this.coachesSubject.asObservable().pipe(
      map(coaches => coaches.filter(coach => coach.status === status)),
      delay(300)
    );
  }

  getCoachesBySubject(subject: string): Observable<Coach[]> {
    return this.coachesSubject.asObservable().pipe(
      map(coaches => coaches.filter(coach => coach.subject === subject)),
      delay(300)
    );
  }

  searchCoaches(query: string): Observable<Coach[]> {
    return this.coachesSubject.asObservable().pipe(
      map(coaches => coaches.filter(coach =>
        coach.name.toLowerCase().includes(query.toLowerCase()) ||
        coach.email.toLowerCase().includes(query.toLowerCase()) ||
        coach.subject.toLowerCase().includes(query.toLowerCase())
      )),
      delay(300)
    );
  }

  getCoachStats(): Observable<{
    total: number;
    active: number;
    onLeave: number;
    inactive: number;
    totalStudents: number;
    averageRating: number;
    totalSalary: number;
  }> {
    return this.coachesSubject.asObservable().pipe(
      map(coaches => {
        const total = coaches.length;
        const active = coaches.filter(c => c.status === 'active').length;
        const onLeave = coaches.filter(c => c.status === 'on-leave').length;
        const inactive = coaches.filter(c => c.status === 'inactive').length;
        const totalStudents = coaches.reduce((sum, c) => sum + c.studentCount, 0);
        const averageRating = coaches.reduce((sum, c) => sum + c.rating, 0) / coaches.length;
        const totalSalary = coaches.reduce((sum, c) => sum + c.salary, 0);

        return {
          total,
          active,
          onLeave,
          inactive,
          totalStudents,
          averageRating,
          totalSalary
        };
      }),
      delay(300)
    );
  }
}
