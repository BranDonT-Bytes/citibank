package com.citibankproject.service;

import com.citibankproject.model.Project;
import com.citibankproject.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<Project> findAll() {
        return projectRepository.findAll();
    }

    public Project findById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));
    }

    public List<Project> findByManagerId(Long managerId) {
        return projectRepository.findByManagerId(managerId);
    }

    public Project save(Project project) {
        return projectRepository.save(project);
    }

    public Project update(Long id, Project updated) {
        Project existing = findById(id);

        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());

        return projectRepository.save(existing);
    }

    public void deleteById(Long id) {
        projectRepository.deleteById(id);
    }
}