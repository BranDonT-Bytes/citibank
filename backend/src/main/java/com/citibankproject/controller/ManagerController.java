package com.citibankproject.controller;

import com.citibankproject.model.Manager;
import com.citibankproject.model.Project;
import com.citibankproject.repository.ManagerRepository;
import com.citibankproject.repository.ProjectRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/managers")
public class ManagerController {

    private final ManagerRepository repository;
    private final ProjectRepository projectRepository;

    public ManagerController(ManagerRepository repository, ProjectRepository projectRepository) {
        this.repository = repository;
        this.projectRepository = projectRepository;
    }

    @GetMapping
    public List<Manager> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}/projects")
    public List<Project> getProjectsByManager(@PathVariable Long id) {
        return projectRepository.findByManagerId(id);
    }

    @PostMapping
    public Manager create(@RequestBody Manager manager) {
        return repository.save(manager);
    }
}