import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { CreateTask } from './pages/create-task/create-task';
import { EditTask } from './pages/edit-task/edit-task';
import { TaskList } from './pages/task-list/task-list';


export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'dashboard',
    component: Dashboard
  },

  {
    path: 'create-task',
    component: CreateTask
  },
{
  path: 'edit-task/:id',
  component: EditTask
},

  {
    path: 'tasks',
    component: TaskList
  },

];
