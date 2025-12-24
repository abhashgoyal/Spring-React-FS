import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-body">
          <div class="row">
            <div class="col-md-3 text-center">
              <img [src]="profile.profilePhotoUrl || 'https://via.placeholder.com/150'" 
                   class="img-fluid rounded-circle mb-3" alt="Profile">
            </div>
            <div class="col-md-9">
              <h2>{{ profile.firstName }} {{ profile.lastName }}</h2>
              <p class="text-muted">{{ profile.headline }}</p>
              <p>{{ profile.jobTitle }} | {{ profile.location }}</p>
              <button class="btn btn-primary" (click)="editMode = !editMode">Edit Profile</button>
            </div>
          </div>
          <div *ngIf="editMode" class="mt-4">
            <h4>Edit Profile</h4>
            <form (ngSubmit)="updateProfile()">
              <div class="mb-3">
                <label class="form-label">Headline</label>
                <input type="text" class="form-control" [(ngModel)]="editData.headline" name="headline">
              </div>
              <div class="mb-3">
                <label class="form-label">Job Title</label>
                <input type="text" class="form-control" [(ngModel)]="editData.jobTitle" name="jobTitle">
              </div>
              <div class="mb-3">
                <label class="form-label">Location</label>
                <input type="text" class="form-control" [(ngModel)]="editData.location" name="location">
              </div>
              <div class="mb-3">
                <label class="form-label">Summary</label>
                <textarea class="form-control" rows="4" [(ngModel)]="editData.summary" name="summary"></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Save Changes</button>
            </form>
          </div>
          <div class="mt-4">
            <h5>Summary</h5>
            <p>{{ profile.summary }}</p>
            <h5>Education</h5>
            <p>{{ profile.education }}</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  profile: any = {};
  editMode = false;
  editData: any = {};

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit() {
    const userId = this.route.snapshot.params['id'];
    this.loadProfile(userId);
  }

  loadProfile(userId: number) {
    this.userService.getProfile(userId).subscribe({
      next: (response) => {
        if (response.success) {
          this.profile = response.data;
          this.editData = { ...response.data };
        }
      }
    });
  }

  updateProfile() {
    this.userService.updateProfile(this.profile.id, this.editData).subscribe({
      next: (response) => {
        if (response.success) {
          this.profile = response.data;
          this.editMode = false;
        }
      }
    });
  }
}

