import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { JobService } from '../../services/job.service';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-header">
          <h4>My Job Applications</h4>
        </div>
        <div class="card-body">
          <div *ngIf="applications.length === 0" class="text-center py-5">
            <p>No applications yet</p>
          </div>
          <div *ngFor="let app of applications" class="card mb-3">
            <div class="card-body">
              <h6>Application #{{ app.id }}</h6>
              <p>Job ID: {{ app.jobId }}</p>
              <p>Status: <span class="badge" [ngClass]="getStatusClass(app.status)">{{ app.status }}</span></p>
              <p class="text-muted">Applied: {{ app.appliedAt | date }}</p>
              <button *ngIf="app.status === 'PENDING'" 
                      class="btn btn-sm btn-danger"
                      (click)="withdrawApplication(app.id)">
                Withdraw
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class MyApplicationsComponent implements OnInit {
  applications: any[] = [];
  currentUser: any;

  constructor(
    private authService: AuthService,
    private jobService: JobService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadApplications();
  }

  loadApplications() {
    this.jobService.getUserApplications(this.currentUser.id).subscribe({
      next: (response) => {
        if (response.success) {
          this.applications = response.data;
        }
      }
    });
  }

  withdrawApplication(applicationId: number) {
    if (confirm('Are you sure you want to withdraw this application?')) {
      this.jobService.withdrawApplication(applicationId, this.currentUser.id).subscribe({
        next: () => this.loadApplications()
      });
    }
  }

  getStatusClass(status: string): string {
    const classes: any = {
      'PENDING': 'bg-warning',
      'REVIEWING': 'bg-info',
      'ACCEPTED': 'bg-success',
      'REJECTED': 'bg-danger',
      'WITHDRAWN': 'bg-secondary'
    };
    return classes[status] || 'bg-secondary';
  }
}

