package com.example.Job.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Job.Model.JobEntity;

public interface  JobRepository extends JpaRepository<JobEntity, Integer> {
    
}
