
package com.kartik.jobtracker.controller;

import com.kartik.jobtracker.entity.Job;
import com.kartik.jobtracker.service.JobService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @PostMapping
    public Job createJob(@RequestBody Job job) {
        return jobService.createJob(job);
    }

    @GetMapping
    public List<Job> getAllJobs() {
        return jobService.getAllJobs();
    }
    @PutMapping("/{id}")
    public Job updateJob(@PathVariable Long id, @RequestBody Job job) {
        return jobService.updateJob(id, job);
    }
    @DeleteMapping("/{id}")
    public void deleteJob(@PathVariable Long id) {
      jobService.deleteJob(id);
    }
    
}
