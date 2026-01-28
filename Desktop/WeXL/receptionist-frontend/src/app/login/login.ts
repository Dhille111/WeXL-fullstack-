import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {

  user = {
    email: '',
    password: ''
  };

  message = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.authService.login(this.user).subscribe({
      next: (res: string) => {
        if (res === 'Login successful') {
          this.message = 'Login successful';
          // ✅ redirect after success
          this.router.navigate(['/home']);
        } else {
          this.message = res;
        }
      },
      error: () => {
        this.message = 'Login failed';
      }
    });
  }
}
