import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-header">
          <h4>Create Post</h4>
        </div>
        <div class="card-body">
          <form (ngSubmit)="createPost()">
            <div class="mb-3">
              <label class="form-label">Content</label>
              <textarea class="form-control" rows="5" [(ngModel)]="post.content" name="content" required></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label">Hashtags (comma separated)</label>
              <input type="text" class="form-control" [(ngModel)]="hashtagsInput" name="hashtags">
            </div>
            <div class="mb-3">
              <label class="form-label">Mentions (user IDs, comma separated)</label>
              <input type="text" class="form-control" [(ngModel)]="mentionsInput" name="mentions">
            </div>
            <div class="mb-3">
              <input type="checkbox" [(ngModel)]="post.isDraft" name="isDraft"> Save as draft
            </div>
            <button type="submit" class="btn btn-primary">Publish</button>
            <button type="button" class="btn btn-secondary ms-2" (click)="router.navigate(['/home'])">Cancel</button>
          </form>
        </div>
      </div>
    </div>
  `
})
export class CreatePostComponent implements OnInit {
  post: any = { content: '', isDraft: false };
  hashtagsInput = '';
  mentionsInput = '';
  currentUser: any;

  constructor(
    private authService: AuthService,
    private contentService: ContentService,
    public router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
    }
  }

  createPost() {
    this.post.userId = this.currentUser.id;
    if (this.hashtagsInput) {
      this.post.hashtags = this.hashtagsInput.split(',').map((h: string) => h.trim());
    }
    if (this.mentionsInput) {
      this.post.mentions = this.mentionsInput.split(',').map((m: string) => parseInt(m.trim()));
    }
    
    this.contentService.createPost(this.post).subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate(['/home']);
        }
      }
    });
  }
}

