import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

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
  selector: 'app-edit-task',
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
  templateUrl: './edit-task.html',
  styleUrl: './edit-task.css'
})
export class EditTask implements OnInit {

  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  taskId!: number;

  editForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    priority: ['MEDIUM', Validators.required],
    status: ['TODO', Validators.required],
    dueDate: [null as Date | null]
  });

  ngOnInit(): void {

    this.taskId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadTask();

  }

  loadTask(): void {

    this.taskService.getTaskById(this.taskId).subscribe({

      next: (task) => {

        this.editForm.patchValue({

          title: task.title,
          description: task.description,
          priority: task.priority,
          status: task.status,
          dueDate: task.dueDate ? new Date(task.dueDate) : null

        });

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }

  updateTask(): void {

    if (this.editForm.invalid) {
      return;
    }

    const dueDate = this.editForm.value.dueDate;

    const task = {
      title: this.editForm.value.title!,
      description: this.editForm.value.description!,
      priority: this.editForm.value.priority!,
      status: this.editForm.value.status!,
      dueDate: dueDate
        ? new Date(dueDate).toISOString().split('T')[0]
        : undefined
    };

    this.taskService.updateTask(this.taskId, task as any).subscribe({

      next: () => {

        alert('Task updated successfully!');

        this.router.navigate(['/tasks']);

      },

      error: (err: any) => {

        console.error(err);

        alert('Failed to update task.');

      }

    });

  }

  deleteTask(): void {

    const confirmed = confirm('Are you sure you want to delete this task?');

    if (!confirmed) {
      return;
    }

    this.taskService.deleteTask(this.taskId).subscribe({

      next: () => {

        alert('Task deleted successfully!');

        this.router.navigate(['/tasks']);

      },

      error: (err: any) => {

        console.error(err);

        alert('Failed to delete task.');

      }

    });

  }

}
