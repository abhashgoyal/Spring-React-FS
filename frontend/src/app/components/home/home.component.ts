import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-md-8">
          <div class="card mb-3">
            <div class="card-body">
              <h5>Start a post</h5>
              <button class="btn btn-outline-primary btn-sm" routerLink="/create-post">Create Post</button>
              <button class="btn btn-outline-primary btn-sm ms-2" routerLink="/create-article">Write Article</button>
            </div>
          </div>
          <div *ngFor="let post of posts" class="card mb-3">
            <div class="card-body">
              <h6>{{ post.userId }}</h6>
              <p>{{ post.content }}</p>
              <div class="d-flex justify-content-between">
                <button class="btn btn-sm btn-outline-primary" (click)="likePost(post.id)">Like ({{ post.likes }})</button>
                <button class="btn btn-sm btn-outline-primary">Comment ({{ post.comments }})</button>
                <button class="btn btn-sm btn-outline-primary">Share ({{ post.shares }})</button>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card">
            <div class="card-body">
              <h6>Recent Activity</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent implements OnInit {
  posts: any[] = [];
  currentUser: any;

  constructor(
    private authService: AuthService,
    private contentService: ContentService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadPosts();
  }

  loadPosts() {
    this.contentService.getRecentPosts(0, 10).subscribe({
      next: (response) => {
        if (response.success) {
          this.posts = response.data;
        }
      }
    });
  }

  likePost(postId: number) {
    const engagement = {
      userId: this.currentUser.id,
      contentId: postId,
      type: 'LIKE',
      contentType: 'POST'
    };
    this.contentService.engage(engagement).subscribe({
      next: () => this.loadPosts()
    });
  }
}

