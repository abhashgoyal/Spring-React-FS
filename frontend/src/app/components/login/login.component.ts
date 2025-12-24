import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-5">
          <div class="card">
            <div class="card-body p-4">
              <h2 class="card-title text-center mb-4">Sign in</h2>
              <div *ngIf="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
              <div *ngIf="lockoutMessage" class="alert alert-warning">
                {{ lockoutMessage }}
                <div *ngIf="lockoutSeconds > 0" class="mt-2">
                  <small>Please try again in {{ lockoutSeconds }} seconds</small>
                </div>
              </div>
              <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
                <div class="mb-3">
                  <label for="email" class="form-label">Email</label>
                  <input type="email" class="form-control" id="email" 
                         [(ngModel)]="credentials.email" name="email" required>
                </div>
                <div class="mb-3">
                  <label for="password" class="form-label">Password</label>
                  <input type="password" class="form-control" id="password" 
                         [(ngModel)]="credentials.password" name="password" required>
                </div>
                <button type="submit" class="btn btn-primary w-100" [disabled]="loading">
                  <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                  Sign in
                </button>
              </form>
              <div class="text-center mt-3">
                <p>Don't have an account? <a routerLink="/register">Sign up</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  credentials = { email: '', password: '' };
  errorMessage = '';
  lockoutMessage = '';
  lockoutSeconds = 0;
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.errorMessage = '';
    this.lockoutMessage = '';

    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        if (response.success) {
          const user = response.data;
          if (!user.profileSetupComplete) {
            this.router.navigate(['/profile-setup']);
          } else {
            this.router.navigate(['/home']);
          }
        }
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        if (error.error?.message?.includes('locked')) {
          this.lockoutMessage = error.error.message;
          const match = error.error.message.match(/(\d+) seconds/);
          if (match) {
            this.lockoutSeconds = parseInt(match[1]);
            this.startCountdown();
          }
        } else {
          this.errorMessage = error.error?.message || 'Invalid credentials';
        }
      }
    });
  }

  startCountdown() {
    const interval = setInterval(() => {
      this.lockoutSeconds--;
      if (this.lockoutSeconds <= 0) {
        clearInterval(interval);
        this.lockoutMessage = '';
      }
    }, 1000);
  }
}

