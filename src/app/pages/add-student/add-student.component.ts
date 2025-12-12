import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../core/student.service';
import { Gender, StudentClass } from '../../core/models/student.model';

@Component({
  selector: 'app-add-student',
  standalone: false,
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent implements OnInit {
  classes: StudentClass[] = [6, 7, 8, 9];
  genders: Gender[] = ['Male', 'Female'];
  subjects = ['Math', 'Science', 'English', 'Computer Science', 'Social Studies'];

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router
  ) {
    // initialize the form using the injected FormBuilder to avoid use-before-initialization
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      class: [null as unknown as StudentClass, [Validators.required]],
      gender: [null as unknown as Gender, [Validators.required]],
      hasHobby: [false],
      hobby: [''],
      favouriteSubject: ['']
    });
  }

  ngOnInit(): void {
    // If Has hobby unchecked, clear hobby
    this.form.get('hasHobby')!.valueChanges.subscribe((v) => {
      if (!v) this.form.get('hobby')!.setValue('');
    });
  }

  get f() { return this.form.controls; }

  classMessage(): string {
    const cls = this.form.get('class')!.value as StudentClass | null;
    if (!cls) return '';
    if (cls === 9) return 'You will appear in board exams soon. All the Best !!';
    if (cls === 6) return 'Welcome to middle school!';
    return 'Education and hobby go hand in hand!';
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;

    this.studentService.addStudent({
      name: (v.name || '').trim(),
      class: v.class as StudentClass,
      gender: v.gender as Gender,
      hasHobby: !!v.hasHobby,
      hobby: v.hasHobby ? (v.hobby || '').trim() : '',
      favouriteSubject: (v.favouriteSubject || '').trim() || undefined
    });

    this.router.navigateByUrl('/');
  }

  cancel() {
    this.router.navigateByUrl('/');
  }
}
