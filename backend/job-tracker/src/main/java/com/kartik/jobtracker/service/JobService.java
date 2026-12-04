
package com.kartik.jobtracker.service;

import com.kartik.jobtracker.entity.Job;
import com.kartik.jobtracker.repository.JobRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public Job createJob(Job job) {
        return jobRepository.save(job);
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public Job updateJob(Long id, Job updatedJob) {

        Job existingJob = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        existingJob.setCompanyName(updatedJob.getCompanyName());
        existingJob.setJobRole(updatedJob.getJobRole());
        existingJob.setStatus(updatedJob.getStatus());
        existingJob.setApplicationDate(updatedJob.getApplicationDate());

        return jobRepository.save(existingJob);
    }
    public void deleteJob(Long id) {
    if (!jobRepository.existsById(id)) {
        throw new RuntimeException("Job not found");
    }

    jobRepository.deleteById(id);
    }
}
