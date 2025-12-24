package com.linkedin.recruitment.controller;

import com.linkedin.recruitment.dto.*;
import com.linkedin.recruitment.entity.Job;
import com.linkedin.recruitment.entity.JobApplication;
import com.linkedin.recruitment.service.RecruitmentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/recruitment")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Recruitment Management", description = "APIs for job listings and applications")
public class RecruitmentController {

    private final RecruitmentService recruitmentService;

    @PostMapping("/jobs")
    @Operation(summary = "Create a new job listing")
    public ResponseEntity<ApiResponse<JobDTO>> createJob(@Valid @RequestBody JobDTO jobDTO) {
        return ResponseEntity.ok(recruitmentService.createJob(jobDTO));
    }

    @GetMapping("/jobs/{jobId}")
    @Operation(summary = "Get job by ID")
    public ResponseEntity<ApiResponse<JobDTO>> getJob(@PathVariable Long jobId) {
        return ResponseEntity.ok(recruitmentService.getJob(jobId));
    }

    @GetMapping("/jobs")
    @Operation(summary = "Get all active jobs")
    public ResponseEntity<ApiResponse<java.util.List<JobDTO>>> getAllJobs() {
        return ResponseEntity.ok(recruitmentService.getAllJobs());
    }

    @GetMapping("/jobs/search")
    @Operation(summary = "Search jobs by filters")
    public ResponseEntity<ApiResponse<java.util.List<JobDTO>>> searchJobs(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) Job.JobType jobType) {
        return ResponseEntity.ok(recruitmentService.searchJobs(category, location, jobType));
    }

    @PostMapping("/applications")
    @Operation(summary = "Apply for a job")
    public ResponseEntity<ApiResponse<JobApplicationDTO>> applyForJob(
            @Valid @RequestBody JobApplicationDTO applicationDTO) {
        return ResponseEntity.ok(recruitmentService.applyForJob(applicationDTO));
    }

    @GetMapping("/applications/user/{userId}")
    @Operation(summary = "Get user's job applications")
    public ResponseEntity<ApiResponse<java.util.List<JobApplicationDTO>>> getUserApplications(
            @PathVariable Long userId) {
        return ResponseEntity.ok(recruitmentService.getUserApplications(userId));
    }

    @GetMapping("/applications/{applicationId}")
    @Operation(summary = "Get application by ID")
    public ResponseEntity<ApiResponse<JobApplicationDTO>> getApplication(
            @PathVariable Long applicationId) {
        return ResponseEntity.ok(recruitmentService.getApplication(applicationId));
    }

    @PutMapping("/applications/{applicationId}/status")
    @Operation(summary = "Update application status")
    public ResponseEntity<ApiResponse<JobApplicationDTO>> updateApplicationStatus(
            @PathVariable Long applicationId,
            @RequestParam JobApplication.ApplicationStatus status) {
        return ResponseEntity.ok(recruitmentService.updateApplicationStatus(applicationId, status));
    }

    @PutMapping("/applications/{applicationId}/withdraw")
    @Operation(summary = "Withdraw application")
    public ResponseEntity<ApiResponse<Void>> withdrawApplication(
            @PathVariable Long applicationId, @RequestParam Long userId) {
        return ResponseEntity.ok(recruitmentService.withdrawApplication(applicationId, userId));
    }
}

