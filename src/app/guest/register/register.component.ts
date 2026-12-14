
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  user = {
    name: '',
    phone: '',
    email: '',
    city: 'Satara',
    occasion: 'Bridal Mehndi',
    date: '',
    password: ''
  };

  showPass = false;
  success = false;
  loading = false;

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  register() {

    if (
      !this.user.name ||
      !this.user.phone ||
      !this.user.email ||
      !this.user.password
    ) {
      alert('Please fill all required fields!');
      return;
    }

    if (this.user.password.length < 6) {
      alert('Password must be at least 6 characters!');
      return;
    }

    this.loading = true;

    this.api.register(this.user).subscribe({

      next: (response: any) => {

        this.loading = false;
        this.success = true;

        alert('Registration Successful! Please Login.');

        this.router.navigate(['/login']);

      },

      error: (error) => {

        this.loading = false;

        alert(
          error.error?.message ||
          'Registration Failed! Please try again.'
        );

      }

    });

  }
}
