package com.example.Job.Services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Job.DAO.JobDAO;
import com.example.Job.Model.JobEntity;

@Service
public class JobServices {
    
    
     private final JobDAO dao;

    public JobServices(JobDAO dao) {
        this.dao = dao;
    }

    public JobEntity addJob(JobEntity Job) {
        return dao.saveJob(Job);
    }

    public List<JobEntity> getAllJob() {
        return dao.getAllJobs();
    }

    public JobEntity getJobById(int id) {
        return dao.getJobById(id);
    }

    public JobEntity updateJob(int id, JobEntity Job) {
        return dao.updateJob(id, Job);
    }

    public void deleteJobById(int id) {
        dao.deleteJob(id);
    }
}
