package com.example.Job.Controller;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Job.Model.JobEntity;
import com.example.Job.Services.JobServices;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/Job-applications")

public class JobController {
 
    
     private final JobServices service;

    public JobController(JobServices service) {
        this.service = service;
    }

    @PostMapping
    public JobEntity addJob(@RequestBody JobEntity Job) {
        return service.addJob(Job);
    }

    @GetMapping
    public List<JobEntity> getJob() {
        return service.getAllJob();
    }

    @GetMapping("/{id}")
    public JobEntity getbyid(@PathVariable int id) {
        return service.getJobById(id);
    }

    @PutMapping("/{id}")
    public JobEntity updateJob(
            @PathVariable int id,
            @RequestBody JobEntity Job) {
        return service.updateJob(id, Job);
    }

    @DeleteMapping("/{id}")
    public String deleteJob(@PathVariable int id) {
        service.deleteJobById(id);
        return "Deleted successfully";
    }
}

    



