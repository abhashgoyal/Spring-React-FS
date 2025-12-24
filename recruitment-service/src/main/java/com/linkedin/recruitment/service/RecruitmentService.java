package com.linkedin.recruitment.service;

import com.linkedin.recruitment.dto.*;
import com.linkedin.recruitment.entity.Job;
import com.linkedin.recruitment.entity.JobApplication;
import com.linkedin.recruitment.exception.JobNotFoundException;
import com.linkedin.recruitment.repository.JobApplicationRepository;
import com.linkedin.recruitment.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class RecruitmentService {

    private final JobRepository jobRepository;
    private final JobApplicationRepository jobApplicationRepository;
    private final ModelMapper modelMapper;

    @Transactional
    public ApiResponse<JobDTO> createJob(JobDTO jobDTO) {
        log.info("Creating job: {}", jobDTO.getTitle());
        Job job = modelMapper.map(jobDTO, Job.class);
        job.setPostedAt(LocalDateTime.now());
        job.setIsActive(true);
        
        Job savedJob = jobRepository.save(job);
        JobDTO response = modelMapper.map(savedJob, JobDTO.class);
        return ApiResponse.success("Job created successfully", response);
    }

    public ApiResponse<JobDTO> getJob(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new JobNotFoundException("Job not found"));
        JobDTO jobDTO = modelMapper.map(job, JobDTO.class);
        return ApiResponse.success("Job retrieved successfully", jobDTO);
    }

    public ApiResponse<List<JobDTO>> getAllJobs() {
        List<Job> jobs = jobRepository.findByIsActiveTrue();
        List<JobDTO> jobDTOs = jobs.stream()
                .map(job -> modelMapper.map(job, JobDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Jobs retrieved successfully", jobDTOs);
    }

    public ApiResponse<List<JobDTO>> searchJobs(String category, String location, Job.JobType jobType) {
        List<Job> jobs = jobRepository.findJobsByFilters(category, location, jobType);
        List<JobDTO> jobDTOs = jobs.stream()
                .map(job -> modelMapper.map(job, JobDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Jobs retrieved successfully", jobDTOs);
    }

    @Transactional
    public ApiResponse<JobApplicationDTO> applyForJob(JobApplicationDTO applicationDTO) {
        log.info("User {} applying for job {}", applicationDTO.getUserId(), applicationDTO.getJobId());
        
        Job job = jobRepository.findById(applicationDTO.getJobId())
                .orElseThrow(() -> new JobNotFoundException("Job not found"));

        if (!job.getIsActive()) {
            throw new RuntimeException("Job is no longer active");
        }

        // Check if already applied
        jobApplicationRepository.findByJobIdAndUserId(
                applicationDTO.getJobId(), applicationDTO.getUserId())
                .ifPresent(app -> {
                    throw new RuntimeException("Already applied for this job");
                });

        JobApplication application = modelMapper.map(applicationDTO, JobApplication.class);
        application.setStatus(JobApplication.ApplicationStatus.PENDING);
        application.setAppliedAt(LocalDateTime.now());
        application.setUpdatedAt(LocalDateTime.now());

        JobApplication savedApplication = jobApplicationRepository.save(application);
        JobApplicationDTO response = modelMapper.map(savedApplication, JobApplicationDTO.class);
        return ApiResponse.success("Successfully added", response);
    }

    public ApiResponse<List<JobApplicationDTO>> getUserApplications(Long userId) {
        List<JobApplication> applications = jobApplicationRepository.findByUserId(userId);
        List<JobApplicationDTO> applicationDTOs = applications.stream()
                .map(app -> modelMapper.map(app, JobApplicationDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Applications retrieved successfully", applicationDTOs);
    }

    public ApiResponse<JobApplicationDTO> getApplication(Long applicationId) {
        JobApplication application = jobApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        JobApplicationDTO applicationDTO = modelMapper.map(application, JobApplicationDTO.class);
        return ApiResponse.success("Application retrieved successfully", applicationDTO);
    }

    @Transactional
    public ApiResponse<JobApplicationDTO> updateApplicationStatus(
            Long applicationId, JobApplication.ApplicationStatus status) {
        JobApplication application = jobApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setStatus(status);
        application.setUpdatedAt(LocalDateTime.now());
        JobApplication updatedApplication = jobApplicationRepository.save(application);

        JobApplicationDTO response = modelMapper.map(updatedApplication, JobApplicationDTO.class);
        return ApiResponse.success("Application status updated successfully", response);
    }

    @Transactional
    public ApiResponse<Void> withdrawApplication(Long applicationId, Long userId) {
        JobApplication application = jobApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        if (!application.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized to withdraw this application");
        }

        application.setStatus(JobApplication.ApplicationStatus.WITHDRAWN);
        application.setUpdatedAt(LocalDateTime.now());
        jobApplicationRepository.save(application);

        return ApiResponse.success("Application withdrawn successfully", null);
    }
}

