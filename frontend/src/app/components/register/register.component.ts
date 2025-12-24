import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6">
          <div class="card">
            <div class="card-body p-4">
              <h2 class="card-title text-center mb-4">Join LinkedIn</h2>
              <div *ngIf="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
              <div *ngIf="successMessage" class="alert alert-success">{{ successMessage }}</div>
              <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="firstName" class="form-label">First Name</label>
                    <input type="text" class="form-control" id="firstName" 
                           [(ngModel)]="userData.firstName" name="firstName" 
                           pattern="^[A-Z][a-zA-Z]*$" required>
                    <small class="text-danger" *ngIf="registerForm.controls['firstName']?.errors?.['pattern']">
                      First letter must be capitalized, only English letters
                    </small>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label for="lastName" class="form-label">Last Name</label>
                    <input type="text" class="form-control" id="lastName" 
                           [(ngModel)]="userData.lastName" name="lastName" 
                           pattern="^[A-Z][a-zA-Z]*$" required>
                    <small class="text-danger" *ngIf="registerForm.controls['lastName']?.errors?.['pattern']">
                      First letter must be capitalized, only English letters
                    </small>
                  </div>
                </div>
                <div class="mb-3">
                  <label for="email" class="form-label">Email</label>
                  <input type="email" class="form-control" id="email" 
                         [(ngModel)]="userData.email" name="email" 
                         pattern="^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.(com|org|in)$" required>
                  <small class="text-danger" *ngIf="registerForm.controls['email']?.errors?.['pattern']">
                    Please provide a valid email (domains: com, org, in)
                  </small>
                </div>
                <div class="mb-3">
                  <label for="password" class="form-label">Password</label>
                  <input type="password" class="form-control" id="password" 
                         [(ngModel)]="userData.password" name="password" 
                         pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$" required>
                  <small class="text-muted">
                    Must contain lowercase, uppercase, digit, special character (8-16 characters)
                  </small>
                </div>
                <div class="mb-3">
                  <label for="confirmPassword" class="form-label">Confirm Password</label>
                  <input type="password" class="form-control" id="confirmPassword" 
                         [(ngModel)]="userData.confirmPassword" name="confirmPassword" required>
                  <small class="text-danger" *ngIf="!passwordsMatch() && userData.confirmPassword">
                    Passwords do not match
                  </small>
                </div>
                <button type="submit" class="btn btn-primary w-100" [disabled]="loading || !passwordsMatch()">
                  <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                  Join now
                </button>
              </form>
              <div class="text-center mt-3">
                <p>Already have an account? <a routerLink="/login">Sign in</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  userData = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  };
  errorMessage = '';
  successMessage = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  passwordsMatch(): boolean {
    return this.userData.password === this.userData.confirmPassword;
  }

  onSubmit() {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.register(this.userData).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Registration successful! Redirecting to login...';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        }
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'Registration failed';
      }
    });
  }
}

