
package com.kartik.jobtracker.service;

import com.kartik.jobtracker.entity.Job;
import com.kartik.jobtracker.entity.User;

import com.kartik.jobtracker.repository.JobRepository;
import com.kartik.jobtracker.repository.UserRepository;

import com.kartik.jobtracker.exception.JobNotFoundException;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public JobService(
            JobRepository jobRepository,
            UserRepository userRepository) {

        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    // Get the currently authenticated user
    private User getCurrentUser() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalStateException(
                                "Authenticated user not found"
                        )
                );
    }

    // Create a job for the logged-in user
    public Job createJob(Job job) {

        User currentUser = getCurrentUser();

        job.setUser(currentUser);

        return jobRepository.save(job);
    }

    // Get only the logged-in user's jobs
    public List<Job> getAllJobs() {

        User currentUser = getCurrentUser();

        return jobRepository.findAllByUser_Id(
                currentUser.getId()
        );
    }

    // Update only a job belonging to the logged-in user
    public Job updateJob(Long id, Job updatedJob) {

        User currentUser = getCurrentUser();

        Job existingJob = jobRepository
                .findByIdAndUser_Id(id, currentUser.getId())
                .orElseThrow(() ->
                        new JobNotFoundException(
                                "Job not found with ID: " + id
                        )
                );

        existingJob.setCompanyName(updatedJob.getCompanyName());
        existingJob.setJobRole(updatedJob.getJobRole());
        existingJob.setStatus(updatedJob.getStatus());
        existingJob.setApplicationDate(
                updatedJob.getApplicationDate()
        );

        return jobRepository.save(existingJob);
    }

    // Delete only a job belonging to the logged-in user
    public void deleteJob(Long id) {

        User currentUser = getCurrentUser();

        Job existingJob = jobRepository
                .findByIdAndUser_Id(id, currentUser.getId())
                .orElseThrow(() ->
                        new JobNotFoundException(
                                "Job not found with ID: " + id
                        )
                );

        jobRepository.delete(existingJob);
    }
}
