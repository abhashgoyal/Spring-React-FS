package com.linkedin.content.repository;

import com.linkedin.content.entity.Engagement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EngagementRepository extends JpaRepository<Engagement, Long> {
    List<Engagement> findByContentIdAndContentType(Long contentId, Engagement.ContentType contentType);
    Optional<Engagement> findByUserIdAndContentIdAndContentTypeAndType(
            Long userId, Long contentId, Engagement.ContentType contentType, Engagement.EngagementType type);
    List<Engagement> findByUserIdOrderByCreatedAtDesc(Long userId);
}

