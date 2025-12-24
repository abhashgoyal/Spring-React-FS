package com.linkedin.recruitment.repository;

import com.linkedin.recruitment.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findByIsActiveTrue();
    
    @Query("SELECT j FROM Job j WHERE j.isActive = true AND " +
           "(:category IS NULL OR j.category = :category) AND " +
           "(:location IS NULL OR j.location LIKE %:location%) AND " +
           "(:jobType IS NULL OR j.jobType = :jobType)")
    List<Job> findJobsByFilters(@Param("category") String category,
                                @Param("location") String location,
                                @Param("jobType") Job.JobType jobType);
}

