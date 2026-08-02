import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { Navbar } from '../../components/navbar/navbar';
import { TaskService } from '../../services/task.service';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [
    Navbar,
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule
  ],
  templateUrl: './create-task.html',
  styleUrl: './create-task.css'
})
export class CreateTask {

  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private router = inject(Router);

  taskForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    priority: ['MEDIUM', Validators.required],
    status: ['TODO', Validators.required],
    dueDate: ['']
  });

  createTask(): void {

    if (this.taskForm.invalid) {
      return;
    }

    const task = {
      title: this.taskForm.value.title!,
      description: this.taskForm.value.description!,
      priority: this.taskForm.value.priority!,
      status: this.taskForm.value.status!,
      dueDate: this.taskForm.value.dueDate || undefined
    };

    this.taskService.createTask(task).subscribe({

      next: () => {


        this.router.navigate(['/tasks']);

      },

      error: (err) => {

        console.error(err);

        if (err.error) {
          alert(JSON.stringify(err.error));
        } else {
          alert('Failed to create task');
        }

      }

    });

  }

}
