import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-create-article',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-header">
          <h4>Write Article</h4>
        </div>
        <div class="card-body">
          <form (ngSubmit)="createArticle()">
            <div class="mb-3">
              <label class="form-label">Title</label>
              <input type="text" class="form-control" [(ngModel)]="article.title" name="title" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Content</label>
              <textarea class="form-control" rows="15" [(ngModel)]="article.content" name="content" required></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label">Hashtags (comma separated)</label>
              <input type="text" class="form-control" [(ngModel)]="hashtagsInput" name="hashtags">
            </div>
            <div class="mb-3">
              <input type="checkbox" [(ngModel)]="article.isDraft" name="isDraft"> Save as draft
            </div>
            <button type="submit" class="btn btn-primary">Publish</button>
            <button type="button" class="btn btn-secondary ms-2" (click)="router.navigate(['/home'])">Cancel</button>
          </form>
        </div>
      </div>
    </div>
  `
})
export class CreateArticleComponent implements OnInit {
  article: any = { title: '', content: '', isDraft: false };
  hashtagsInput = '';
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

  createArticle() {
    this.article.userId = this.currentUser.id;
    if (this.hashtagsInput) {
      this.article.hashtags = this.hashtagsInput.split(',').map((h: string) => h.trim());
    }
    
    this.contentService.createArticle(this.article).subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate(['/home']);
        }
      }
    });
  }
}

