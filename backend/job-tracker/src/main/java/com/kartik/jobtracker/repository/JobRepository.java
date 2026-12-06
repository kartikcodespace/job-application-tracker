
package com.kartik.jobtracker.repository;

import com.kartik.jobtracker.entity.Job;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface JobRepository extends JpaRepository<Job, Long> {

    // Find all jobs belonging to a particular user
    List<Job> findAllByUser_Id(Long userId);

    // Find a specific job only if it belongs to that user
    Optional<Job> findByIdAndUser_Id(Long id, Long userId);
}
