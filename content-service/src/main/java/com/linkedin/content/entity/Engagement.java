package com.linkedin.content.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "engagements")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Engagement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private Long contentId;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private EngagementType type;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private ContentType contentType;

    private String comment;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum EngagementType {
        LIKE, COMMENT, SHARE, VIEW
    }

    public enum ContentType {
        POST, ARTICLE
    }
}

