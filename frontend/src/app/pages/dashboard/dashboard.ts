import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';

import { Navbar } from '../../components/navbar/navbar';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    Navbar,
    RouterModule,
    NgFor,
    NgIf,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  username = '';

  tasks: Task[] = [];

  totalTasks = 0;
  completedTasks = 0;
  todoTasks = 0;
  inProgressTasks = 0;

  recentTasks: Task[] = [];

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.username = localStorage.getItem('username') || 'User';

    this.taskService.getAllTasks().subscribe({

      next: (tasks) => {

        this.tasks = tasks;

        this.totalTasks = tasks.length;

        this.completedTasks =
          tasks.filter(t => t.status === 'DONE').length;

        this.todoTasks =
          tasks.filter(t => t.status === 'TODO').length;

        this.inProgressTasks =
          tasks.filter(t => t.status === 'IN_PROGRESS').length;

        this.recentTasks = tasks.slice(-5).reverse();

        this.cdr.detectChanges();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

}
