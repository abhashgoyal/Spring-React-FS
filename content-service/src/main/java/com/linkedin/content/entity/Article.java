package com.linkedin.content.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "articles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Article {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String content;

    @ElementCollection
    @CollectionTable(name = "article_hashtags", joinColumns = @JoinColumn(name = "article_id"))
    @Column(name = "hashtag")
    private List<String> hashtags = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "article_mentions", joinColumns = @JoinColumn(name = "article_id"))
    @Column(name = "user_id")
    private List<Long> mentions = new ArrayList<>();

    private Integer likes = 0;
    private Integer comments = 0;
    private Integer shares = 0;
    private Integer views = 0;

    @Column(nullable = false)
    private Boolean isPublished = true;

    private LocalDateTime scheduledAt;
    private Boolean isDraft = false;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    private LocalDateTime updatedAt = LocalDateTime.now();
}

