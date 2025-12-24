import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JobService } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-job-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="card" *ngIf="job.id">
        <div class="card-body">
          <h2>{{ job.title }}</h2>
          <p class="text-muted">{{ job.company }} | {{ job.location }}</p>
          <div class="mb-3">
            <span class="badge bg-primary me-2">{{ job.category }}</span>
            <span class="badge bg-secondary">{{ job.jobType }}</span>
          </div>
          <div class="mb-4">
            <h5>Description</h5>
            <p>{{ job.description }}</p>
          </div>
          <div class="mb-4" *ngIf="job.requirements">
            <h5>Requirements</h5>
            <p>{{ job.requirements }}</p>
          </div>
          <div class="mb-4" *ngIf="job.salaryRange">
            <h5>Salary Range</h5>
            <p>{{ job.salaryRange }}</p>
          </div>
          <div class="card">
            <div class="card-header">
              <h5>Apply for this job</h5>
            </div>
            <div class="card-body">
              <div *ngIf="successMessage" class="alert alert-success">{{ successMessage }}</div>
              <div *ngIf="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
              <form (ngSubmit)="applyForJob()">
                <div class="mb-3">
                  <label class="form-label">Resume URL</label>
                  <input type="url" class="form-control" [(ngModel)]="application.resumeUrl" name="resumeUrl">
                </div>
                <div class="mb-3">
                  <label class="form-label">Cover Letter</label>
                  <textarea class="form-control" rows="5" [(ngModel)]="application.coverLetter" name="coverLetter"></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Apply</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class JobDetailsComponent implements OnInit {
  job: any = {};
  application: any = {};
  successMessage = '';
  errorMessage = '';
  currentUser: any;

  constructor(
    private route: ActivatedRoute,
    private jobService: JobService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    const jobId = this.route.snapshot.params['id'];
    this.loadJob(jobId);
  }

  loadJob(jobId: number) {
    this.jobService.getJob(jobId).subscribe({
      next: (response) => {
        if (response.success) {
          this.job = response.data;
        }
      }
    });
  }

  applyForJob() {
    this.application.jobId = this.job.id;
    this.application.userId = this.currentUser.id;
    
    this.jobService.applyForJob(this.application).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Successfully added';
          this.errorMessage = '';
        }
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to apply';
        this.successMessage = '';
      }
    });
  }
}

