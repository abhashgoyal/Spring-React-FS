package com.linkedin.content.controller;

import com.linkedin.content.dto.*;
import com.linkedin.content.service.ContentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/content")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Content Management", description = "APIs for posts, articles, and engagement")
public class ContentController {

    private final ContentService contentService;

    @PostMapping("/posts")
    @Operation(summary = "Create a new post")
    public ResponseEntity<ApiResponse<PostDTO>> createPost(@Valid @RequestBody PostDTO postDTO) {
        return ResponseEntity.ok(contentService.createPost(postDTO));
    }

    @PostMapping("/articles")
    @Operation(summary = "Create a new article")
    public ResponseEntity<ApiResponse<ArticleDTO>> createArticle(@Valid @RequestBody ArticleDTO articleDTO) {
        return ResponseEntity.ok(contentService.createArticle(articleDTO));
    }

    @GetMapping("/posts/{postId}")
    @Operation(summary = "Get post by ID")
    public ResponseEntity<ApiResponse<PostDTO>> getPost(@PathVariable Long postId) {
        return ResponseEntity.ok(contentService.getPost(postId));
    }

    @GetMapping("/articles/{articleId}")
    @Operation(summary = "Get article by ID")
    public ResponseEntity<ApiResponse<ArticleDTO>> getArticle(@PathVariable Long articleId) {
        return ResponseEntity.ok(contentService.getArticle(articleId));
    }

    @PutMapping("/posts/{postId}")
    @Operation(summary = "Update post")
    public ResponseEntity<ApiResponse<PostDTO>> updatePost(
            @PathVariable Long postId, @Valid @RequestBody PostDTO postDTO) {
        return ResponseEntity.ok(contentService.updatePost(postId, postDTO));
    }

    @PutMapping("/articles/{articleId}")
    @Operation(summary = "Update article")
    public ResponseEntity<ApiResponse<ArticleDTO>> updateArticle(
            @PathVariable Long articleId, @Valid @RequestBody ArticleDTO articleDTO) {
        return ResponseEntity.ok(contentService.updateArticle(articleId, articleDTO));
    }

    @DeleteMapping("/posts/{postId}")
    @Operation(summary = "Delete post")
    public ResponseEntity<ApiResponse<Void>> deletePost(
            @PathVariable Long postId, @RequestParam Long userId) {
        return ResponseEntity.ok(contentService.deletePost(postId, userId));
    }

    @DeleteMapping("/articles/{articleId}")
    @Operation(summary = "Delete article")
    public ResponseEntity<ApiResponse<Void>> deleteArticle(
            @PathVariable Long articleId, @RequestParam Long userId) {
        return ResponseEntity.ok(contentService.deleteArticle(articleId, userId));
    }

    @GetMapping("/posts/recent")
    @Operation(summary = "Get recent posts")
    public ResponseEntity<ApiResponse<java.util.List<PostDTO>>> getRecentPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(contentService.getRecentPosts(page, size));
    }

    @GetMapping("/posts/popular")
    @Operation(summary = "Get popular posts")
    public ResponseEntity<ApiResponse<java.util.List<PostDTO>>> getPopularPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(contentService.getPopularPosts(page, size));
    }

    @GetMapping("/posts/user/{userId}")
    @Operation(summary = "Get user posts")
    public ResponseEntity<ApiResponse<java.util.List<PostDTO>>> getUserPosts(@PathVariable Long userId) {
        return ResponseEntity.ok(contentService.getUserPosts(userId));
    }

    @GetMapping("/articles/user/{userId}")
    @Operation(summary = "Get user articles")
    public ResponseEntity<ApiResponse<java.util.List<ArticleDTO>>> getUserArticles(@PathVariable Long userId) {
        return ResponseEntity.ok(contentService.getUserArticles(userId));
    }

    @GetMapping("/drafts")
    @Operation(summary = "Get user drafts")
    public ResponseEntity<ApiResponse<java.util.List<PostDTO>>> getDrafts(@RequestParam Long userId) {
        return ResponseEntity.ok(contentService.getDrafts(userId));
    }

    @PostMapping("/engage")
    @Operation(summary = "Engage with content (like, comment, share, view)")
    public ResponseEntity<ApiResponse<EngagementDTO>> engage(@Valid @RequestBody EngagementDTO engagementDTO) {
        return ResponseEntity.ok(contentService.engage(engagementDTO));
    }
}

