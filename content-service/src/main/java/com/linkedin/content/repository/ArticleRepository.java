package com.linkedin.content.repository;

import com.linkedin.content.entity.Article;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ArticleRepository extends JpaRepository<Article, Long> {
    List<Article> findByUserId(Long userId);
    Page<Article> findByIsPublishedTrueOrderByCreatedAtDesc(Pageable pageable);
    
    @Query("SELECT a FROM Article a WHERE a.isPublished = true ORDER BY (a.likes + a.comments + a.shares) DESC")
    List<Article> findPopularArticles(Pageable pageable);
    
    @Query("SELECT a FROM Article a WHERE a.userId = :userId AND a.isDraft = true")
    List<Article> findDraftsByUserId(Long userId);
}

