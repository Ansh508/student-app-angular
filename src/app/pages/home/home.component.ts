import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from '../../core/models/student.model';
import { StudentService } from '../../core/student.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  students$: Observable<Student[]>;

  constructor(private studentService: StudentService) {
    this.students$ = this.studentService.getStudents();
  }

  deleteStudent(id: string) {
    if (!id) return;
    const ok = confirm('Delete this student?');
    if (!ok) return;
    this.studentService.deleteStudent(id);
  }

  hobbyText(s: Student) {
    return s.hasHobby && s.hobby?.trim() ? s.hobby.trim() : 'No hobby';
  }
}
