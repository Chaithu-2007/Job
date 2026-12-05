package com.example.Job.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.Job.Model.JobEntity;
import com.example.Job.Repository.JobRepository;

@Component
public class JobDAO {

    private final JobRepository repository;

    public JobDAO(JobRepository repository) {
        this.repository = repository;
    }

    public JobEntity saveJob(JobEntity job) {
        return repository.save(job);
    }

    public List<JobEntity> getAllJobs() {
        return repository.findAll();
    }

    public JobEntity getJobById(Integer id) {
        return repository.findById(id).orElseThrow();
    }

    public JobEntity updateJob(Integer id, JobEntity job) {

        JobEntity oldData = repository.findById(id).orElseThrow();

        oldData.setCandidateName(job.getCandidateName());
        oldData.setEmail(job.getEmail());
        oldData.setPhone(job.getPhone());
        oldData.setJobTitle(job.getJobTitle());
        oldData.setQualification(job.getQualification());
        oldData.setExperienceYears(job.getExperienceYears());
        oldData.setApplicationDate(job.getApplicationDate());
        oldData.setApplicationStatus(job.getApplicationStatus());

        return repository.save(oldData);
    }

    public void deleteJob(Integer id) {
        repository.deleteById(id);
    }
}