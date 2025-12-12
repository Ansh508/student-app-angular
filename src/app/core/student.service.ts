import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Student } from './models/student.model';

const STORAGE_KEY = 'students_v1';

function uid() {
  return crypto?.randomUUID ? crypto.randomUUID() : Math.random().toString(16).slice(2);
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly students$ = new BehaviorSubject<Student[]>(this.loadInitial());

  getStudents() {
    return this.students$.asObservable();
  }

  addStudent(student: Omit<Student, 'id' | 'createdAt'>) {
    const newStudent: Student = {
      ...student,
      id: uid(),
      createdAt: new Date().toISOString(),
    };

    const next = [newStudent, ...this.students$.value];
    this.students$.next(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  deleteStudent(id: string) {
    const next = this.students$.value.filter(s => s.id !== id);
    this.students$.next(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  private loadInitial(): Student[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try { return JSON.parse(raw) as Student[]; } catch { /* ignore */ }
    }

    // ✅ At least 2 students by default (assignment requirement)
    const seed: Student[] = [
      {
        id: uid(),
        name: 'Ansh Gupta',
        class: 8,
        gender: 'Male',
        hasHobby: true,
        hobby: 'Gaming',
        favouriteSubject: 'Computer Science',
        createdAt: new Date().toISOString(),
      },
      {
        id: uid(),
        name: 'Riya Sharma',
        class: 6,
        gender: 'Female',
        hasHobby: false,
        hobby: '',
        favouriteSubject: 'Math',
        createdAt: new Date().toISOString(),
      }
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
}
