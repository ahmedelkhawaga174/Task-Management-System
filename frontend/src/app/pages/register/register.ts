import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);

  registerForm = this.fb.group({

    username: ['', Validators.required],

    email: ['', [Validators.required, Validators.email]],

    password: ['', [Validators.required, Validators.minLength(8)]],

    confirmPassword: ['', Validators.required]

  });

  register(): void {

    if (this.registerForm.invalid) {
      return;
    }

    if (
      this.registerForm.value.password !==
      this.registerForm.value.confirmPassword
    ) {

      alert('Passwords do not match');

      return;

    }

    const user = {

      username: this.registerForm.value.username!,

      email: this.registerForm.value.email!,

      password: this.registerForm.value.password!

    };

    this.authService.register(user).subscribe({

      next: (response: any) => {

        this.authService.saveToken(response.token);
        localStorage.setItem(
          'username',
          this.registerForm.value.username!
        );

        this.router.navigate(['/dashboard']);

      },

      error: (err: any) => {

        console.error(err);

        alert('Registration failed');

      }

    });

  }

}
