package com.linkedin.network.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class FollowDTO {
    private Long id;

    @NotNull(message = "Please provide a valid followerId")
    private Long followerId;

    @NotNull(message = "Please provide a valid followingId")
    private Long followingId;

    private LocalDateTime createdAt;
}

