package com.citibankproject.controller;

import com.citibankproject.model.Project;
import com.citibankproject.service.ProjectService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminController {

    private final ProjectService projectService;

    public AdminController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @GetMapping("/projects")
    public List<Project> getProjects() {
        return projectService.findAll();
    }

    @PostMapping("/projects")
    public Project createProject(@RequestBody Project project) {
        return projectService.save(project);
    }
}