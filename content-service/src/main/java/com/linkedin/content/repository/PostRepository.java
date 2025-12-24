package com.linkedin.content.repository;

import com.linkedin.content.entity.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    List<Post> findByUserId(Long userId);
    Page<Post> findByIsPublishedTrueOrderByCreatedAtDesc(Pageable pageable);
    
    @Query("SELECT p FROM Post p WHERE p.isPublished = true ORDER BY (p.likes + p.comments + p.shares) DESC")
    List<Post> findPopularPosts(Pageable pageable);
    
    @Query("SELECT p FROM Post p WHERE p.userId = :userId AND p.isDraft = true")
    List<Post> findDraftsByUserId(Long userId);
}

