package com.linkedin.network.dto;

import com.linkedin.network.entity.Connection;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ConnectionDTO {
    private Long id;

    @NotNull(message = "Please provide a valid userId")
    private Long userId;

    @NotNull(message = "Please provide a valid connectedUserId")
    private Long connectedUserId;

    private Connection.ConnectionStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

