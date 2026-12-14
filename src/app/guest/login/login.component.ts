
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginData = {
    email: '',
    password: ''
  };

  showPass = false;
  loading = false;

  constructor(
    private api: ApiService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  login(): void {

    if (!this.loginData.email || !this.loginData.password) {
      alert('Email and Password required!');
      return;
    }

    this.loading = true;

    this.api.login(this.loginData).subscribe({

      next: (response: any) => {

        this.loading = false;

        if (!response.success || !response.user) {
          alert('Invalid login response!');
          return;
        }

        const user = {
          id: response.user.id,
          name: response.user.name || '',
          phone: response.user.phone || '',
          email: response.user.email || '',
          role: response.user.role || ''
        };

        // SAVE USER DETAILS
        if (isPlatformBrowser(this.platformId)) {

          localStorage.setItem(
            'loggedInUser',
            JSON.stringify(user)
          );

          console.log('LOGIN USER DATA:', user);

        }

        // ADMIN LOGIN
        if (user.role === 'admin') {

          alert('Welcome Admin! Login Successful.');

          this.router.navigate(['/admin/dashboard']);

        }

        // NORMAL USER LOGIN
        else if (user.role === 'user') {

          alert('Welcome ' + user.name + '! Login Successful.');

          this.router.navigate(['/user/home']);

        }

        // UNKNOWN ROLE
        else {

          if (isPlatformBrowser(this.platformId)) {
            localStorage.removeItem('loggedInUser');
          }

          alert('Invalid user role! Please contact administrator.');

        }

      },

      error: (error: any) => {

        this.loading = false;

        console.error('Login Error:', error);

        alert(
          error.error?.message ||
          'Invalid Email or Password!'
        );

      }

    });

  }

}
