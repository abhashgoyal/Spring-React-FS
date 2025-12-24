import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-profile-setup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header">
              <h4>Complete Your Profile</h4>
            </div>
            <div class="card-body">
              <div *ngIf="successMessage" class="alert alert-success">{{ successMessage }}</div>
              <form (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label class="form-label">Profile Photo URL</label>
                  <input type="url" class="form-control" [(ngModel)]="profileData.profilePhotoUrl" name="profilePhotoUrl">
                </div>
                <div class="mb-3">
                  <label class="form-label">Headline</label>
                  <input type="text" class="form-control" [(ngModel)]="profileData.headline" name="headline">
                </div>
                <div class="mb-3">
                  <label class="form-label">Job Title</label>
                  <input type="text" class="form-control" [(ngModel)]="profileData.jobTitle" name="jobTitle">
                </div>
                <div class="mb-3">
                  <label class="form-label">Location</label>
                  <input type="text" class="form-control" [(ngModel)]="profileData.location" name="location">
                </div>
                <div class="mb-3">
                  <label class="form-label">Summary</label>
                  <textarea class="form-control" rows="4" [(ngModel)]="profileData.summary" name="summary"></textarea>
                </div>
                <div class="mb-3">
                  <label class="form-label">Education</label>
                  <input type="text" class="form-control" [(ngModel)]="profileData.education" name="education">
                </div>
                <div class="d-flex justify-content-between">
                  <button type="button" class="btn btn-outline-secondary" (click)="skip()">Skip for now</button>
                  <button type="submit" class="btn btn-primary">Save</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProfileSetupComponent implements OnInit {
  profileData: any = {};
  currentUser: any;
  successMessage = '';

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
    }
  }

  onSubmit() {
    this.userService.updateProfile(this.currentUser.id, this.profileData).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Profile updated successfully!';
          this.authService.setCurrentUser(response.data);
          setTimeout(() => {
            this.router.navigate(['/home']);
          }, 1500);
        }
      }
    });
  }

  skip() {
    this.router.navigate(['/home']);
  }
}

