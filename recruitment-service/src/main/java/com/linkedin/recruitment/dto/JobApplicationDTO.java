package com.linkedin.recruitment.dto;

import com.linkedin.recruitment.entity.JobApplication;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class JobApplicationDTO {
    private Long id;

    @NotNull(message = "Please provide a valid jobId")
    private Long jobId;

    @NotNull(message = "Please provide a valid userId")
    private Long userId;

    private String resumeUrl;
    private String coverLetter;
    private JobApplication.ApplicationStatus status;
    private LocalDateTime appliedAt;
    private LocalDateTime updatedAt;
}

