package com.linkedin.content.dto;

import com.linkedin.content.entity.Engagement;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class EngagementDTO {
    private Long id;

    @NotNull(message = "Please provide a valid userId")
    private Long userId;

    @NotNull(message = "Please provide a valid contentId")
    private Long contentId;

    @NotNull(message = "Please provide a valid type")
    private Engagement.EngagementType type;

    @NotNull(message = "Please provide a valid contentType")
    private Engagement.ContentType contentType;

    private String comment;
    private LocalDateTime createdAt;
}

