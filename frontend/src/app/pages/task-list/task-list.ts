import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { RouterModule } from '@angular/router';

import { Navbar } from '../../components/navbar/navbar';

import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, NgClass } from '@angular/common';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    Navbar,
    RouterModule,
    FormsModule,
    NgFor,
    NgIf,
    NgClass,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList implements OnInit {

  tasks: Task[] = [];

  searchText = '';

  selectedStatus = 'ALL';

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    console.log('TaskList initialized');

    this.loadTasks();

  }

  loadTasks(): void {

    this.taskService.getAllTasks().subscribe({

      next: (data) => {

        this.tasks = data;

        console.log('Tasks loaded:', this.tasks);

        // Force Angular to refresh the page
        this.cdr.detectChanges();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  get filteredTasks(): Task[] {

    return this.tasks.filter(task => {

      const matchesSearch =
        task.title.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesStatus =
        this.selectedStatus === 'ALL' ||
        task.status === this.selectedStatus;

      return matchesSearch && matchesStatus;

    });

  }
deleteTask(id: number): void {

  const confirmed = confirm('Are you sure you want to delete this task?');

  if (!confirmed) {
    return;
  }

  this.taskService.deleteTask(id).subscribe({

    next: () => {

      this.loadTasks();

      alert('Task deleted successfully!');

    },

    error: (err) => {

      console.error(err);

      alert('Failed to delete task.');

    }

  });

}

}
