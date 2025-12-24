import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { JobService } from '../../services/job.service';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-md-3">
          <div class="card">
            <div class="card-header">
              <h6>Filters</h6>
            </div>
            <div class="card-body">
              <div class="mb-3">
                <label class="form-label">Category</label>
                <input type="text" class="form-control" [(ngModel)]="filters.category">
              </div>
              <div class="mb-3">
                <label class="form-label">Location</label>
                <input type="text" class="form-control" [(ngModel)]="filters.location">
              </div>
              <div class="mb-3">
                <label class="form-label">Job Type</label>
                <select class="form-select" [(ngModel)]="filters.jobType">
                  <option value="">All</option>
                  <option value="FULL_TIME">Full Time</option>
                  <option value="PART_TIME">Part Time</option>
                  <option value="CONTRACT">Contract</option>
                  <option value="INTERNSHIP">Internship</option>
                </select>
              </div>
              <button class="btn btn-primary w-100" (click)="searchJobs()">Search</button>
            </div>
          </div>
        </div>
        <div class="col-md-9">
          <div *ngFor="let job of jobs" class="card mb-3">
            <div class="card-body">
              <h5><a [routerLink]="['/jobs', job.id]">{{ job.title }}</a></h5>
              <p class="text-muted">{{ job.company }} | {{ job.location }}</p>
              <p>{{ job.description.substring(0, 200) }}...</p>
              <div class="d-flex justify-content-between">
                <span class="badge bg-primary">{{ job.category }}</span>
                <span class="badge bg-secondary">{{ job.jobType }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class JobsComponent implements OnInit {
  jobs: any[] = [];
  filters: any = {};

  constructor(private jobService: JobService, private router: Router) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.jobService.getAllJobs().subscribe({
      next: (response) => {
        if (response.success) {
          this.jobs = response.data;
        }
      }
    });
  }

  searchJobs() {
    this.jobService.searchJobs(this.filters).subscribe({
      next: (response) => {
        if (response.success) {
          this.jobs = response.data;
        }
      }
    });
  }
}

