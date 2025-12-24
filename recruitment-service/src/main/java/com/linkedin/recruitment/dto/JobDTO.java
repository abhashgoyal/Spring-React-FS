package com.linkedin.recruitment.dto;

import com.linkedin.recruitment.entity.Job;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class JobDTO {
    private Long id;

    @NotBlank(message = "Please provide a valid title")
    private String title;

    @NotBlank(message = "Please provide a valid company")
    private String company;

    @NotBlank(message = "Please provide a valid description")
    private String description;

    @NotBlank(message = "Please provide a valid location")
    private String location;

    @NotBlank(message = "Please provide a valid category")
    private String category;

    @NotNull(message = "Please provide a valid jobType")
    private Job.JobType jobType;

    private String salaryRange;
    private String requirements;
    private LocalDateTime postedAt;
    private Boolean isActive;
}

