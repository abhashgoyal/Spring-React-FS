package com.linkedin.content.service;

import com.linkedin.content.dto.*;
import com.linkedin.content.entity.*;
import com.linkedin.content.exception.ContentNotFoundException;
import com.linkedin.content.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ContentService {

    private final PostRepository postRepository;
    private final ArticleRepository articleRepository;
    private final EngagementRepository engagementRepository;
    private final ModelMapper modelMapper;

    @Transactional
    public ApiResponse<PostDTO> createPost(PostDTO postDTO) {
        log.info("Creating post for user: {}", postDTO.getUserId());
        Post post = modelMapper.map(postDTO, Post.class);
        post.setCreatedAt(LocalDateTime.now());
        post.setUpdatedAt(LocalDateTime.now());
        
        if (post.getScheduledAt() != null && post.getScheduledAt().isAfter(LocalDateTime.now())) {
            post.setIsPublished(false);
        }
        
        Post savedPost = postRepository.save(post);
        PostDTO response = modelMapper.map(savedPost, PostDTO.class);
        return ApiResponse.success("Post created successfully", response);
    }

    @Transactional
    public ApiResponse<ArticleDTO> createArticle(ArticleDTO articleDTO) {
        log.info("Creating article for user: {}", articleDTO.getUserId());
        Article article = modelMapper.map(articleDTO, Article.class);
        article.setCreatedAt(LocalDateTime.now());
        article.setUpdatedAt(LocalDateTime.now());
        
        if (article.getScheduledAt() != null && article.getScheduledAt().isAfter(LocalDateTime.now())) {
            article.setIsPublished(false);
        }
        
        Article savedArticle = articleRepository.save(article);
        ArticleDTO response = modelMapper.map(savedArticle, ArticleDTO.class);
        return ApiResponse.success("Article created successfully", response);
    }

    public ApiResponse<PostDTO> getPost(Long postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ContentNotFoundException("Post not found"));
        PostDTO postDTO = modelMapper.map(post, PostDTO.class);
        return ApiResponse.success("Post retrieved successfully", postDTO);
    }

    public ApiResponse<ArticleDTO> getArticle(Long articleId) {
        Article article = articleRepository.findById(articleId)
                .orElseThrow(() -> new ContentNotFoundException("Article not found"));
        ArticleDTO articleDTO = modelMapper.map(article, ArticleDTO.class);
        return ApiResponse.success("Article retrieved successfully", articleDTO);
    }

    @Transactional
    public ApiResponse<PostDTO> updatePost(Long postId, PostDTO postDTO) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ContentNotFoundException("Post not found"));
        
        if (!post.getUserId().equals(postDTO.getUserId())) {
            throw new RuntimeException("Unauthorized to update this post");
        }
        
        post.setContent(postDTO.getContent());
        post.setHashtags(postDTO.getHashtags());
        post.setMentions(postDTO.getMentions());
        post.setIsDraft(postDTO.getIsDraft());
        post.setUpdatedAt(LocalDateTime.now());
        
        Post updatedPost = postRepository.save(post);
        PostDTO response = modelMapper.map(updatedPost, PostDTO.class);
        return ApiResponse.success("Post updated successfully", response);
    }

    @Transactional
    public ApiResponse<ArticleDTO> updateArticle(Long articleId, ArticleDTO articleDTO) {
        Article article = articleRepository.findById(articleId)
                .orElseThrow(() -> new ContentNotFoundException("Article not found"));
        
        if (!article.getUserId().equals(articleDTO.getUserId())) {
            throw new RuntimeException("Unauthorized to update this article");
        }
        
        article.setTitle(articleDTO.getTitle());
        article.setContent(articleDTO.getContent());
        article.setHashtags(articleDTO.getHashtags());
        article.setMentions(articleDTO.getMentions());
        article.setIsDraft(articleDTO.getIsDraft());
        article.setUpdatedAt(LocalDateTime.now());
        
        Article updatedArticle = articleRepository.save(article);
        ArticleDTO response = modelMapper.map(updatedArticle, ArticleDTO.class);
        return ApiResponse.success("Article updated successfully", response);
    }

    @Transactional
    public ApiResponse<Void> deletePost(Long postId, Long userId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ContentNotFoundException("Post not found"));
        
        if (!post.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized to delete this post");
        }
        
        postRepository.delete(post);
        return ApiResponse.success("Post deleted successfully", null);
    }

    @Transactional
    public ApiResponse<Void> deleteArticle(Long articleId, Long userId) {
        Article article = articleRepository.findById(articleId)
                .orElseThrow(() -> new ContentNotFoundException("Article not found"));
        
        if (!article.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized to delete this article");
        }
        
        articleRepository.delete(article);
        return ApiResponse.success("Article deleted successfully", null);
    }

    public ApiResponse<List<PostDTO>> getRecentPosts(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Post> posts = postRepository.findByIsPublishedTrueOrderByCreatedAtDesc(pageable);
        List<PostDTO> postDTOs = posts.stream()
                .map(post -> modelMapper.map(post, PostDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Recent posts retrieved successfully", postDTOs);
    }

    public ApiResponse<List<PostDTO>> getPopularPosts(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        List<Post> posts = postRepository.findPopularPosts(pageable);
        List<PostDTO> postDTOs = posts.stream()
                .map(post -> modelMapper.map(post, PostDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Popular posts retrieved successfully", postDTOs);
    }

    public ApiResponse<List<PostDTO>> getUserPosts(Long userId) {
        List<Post> posts = postRepository.findByUserId(userId);
        List<PostDTO> postDTOs = posts.stream()
                .map(post -> modelMapper.map(post, PostDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("User posts retrieved successfully", postDTOs);
    }

    public ApiResponse<List<ArticleDTO>> getUserArticles(Long userId) {
        List<Article> articles = articleRepository.findByUserId(userId);
        List<ArticleDTO> articleDTOs = articles.stream()
                .map(article -> modelMapper.map(article, ArticleDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("User articles retrieved successfully", articleDTOs);
    }

    public ApiResponse<List<PostDTO>> getDrafts(Long userId) {
        List<Post> drafts = postRepository.findDraftsByUserId(userId);
        List<PostDTO> draftDTOs = drafts.stream()
                .map(post -> modelMapper.map(post, PostDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Drafts retrieved successfully", draftDTOs);
    }

    @Transactional
    public ApiResponse<EngagementDTO> engage(EngagementDTO engagementDTO) {
        log.info("Engagement: {} on content {} by user {}", 
                engagementDTO.getType(), engagementDTO.getContentId(), engagementDTO.getUserId());
        
        Engagement engagement = modelMapper.map(engagementDTO, Engagement.class);
        engagement.setCreatedAt(LocalDateTime.now());
        
        // Update content engagement counts
        if (engagementDTO.getContentType() == Engagement.ContentType.POST) {
            Post post = postRepository.findById(engagementDTO.getContentId())
                    .orElseThrow(() -> new ContentNotFoundException("Post not found"));
            
            if (engagementDTO.getType() == Engagement.EngagementType.LIKE) {
                post.setLikes(post.getLikes() + 1);
            } else if (engagementDTO.getType() == Engagement.EngagementType.COMMENT) {
                post.setComments(post.getComments() + 1);
            } else if (engagementDTO.getType() == Engagement.EngagementType.SHARE) {
                post.setShares(post.getShares() + 1);
            } else if (engagementDTO.getType() == Engagement.EngagementType.VIEW) {
                post.setViews(post.getViews() + 1);
            }
            
            postRepository.save(post);
        } else {
            Article article = articleRepository.findById(engagementDTO.getContentId())
                    .orElseThrow(() -> new ContentNotFoundException("Article not found"));
            
            if (engagementDTO.getType() == Engagement.EngagementType.LIKE) {
                article.setLikes(article.getLikes() + 1);
            } else if (engagementDTO.getType() == Engagement.EngagementType.COMMENT) {
                article.setComments(article.getComments() + 1);
            } else if (engagementDTO.getType() == Engagement.EngagementType.SHARE) {
                article.setShares(article.getShares() + 1);
            } else if (engagementDTO.getType() == Engagement.EngagementType.VIEW) {
                article.setViews(article.getViews() + 1);
            }
            
            articleRepository.save(article);
        }
        
        Engagement savedEngagement = engagementRepository.save(engagement);
        EngagementDTO response = modelMapper.map(savedEngagement, EngagementDTO.class);
        return ApiResponse.success("Engagement recorded successfully", response);
    }
}

