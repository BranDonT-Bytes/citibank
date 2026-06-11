package com.citibankproject.service;

import com.citibankproject.dto.DeliverableRequest;
import com.citibankproject.model.Deliverable;
import com.citibankproject.model.Engineer;
import com.citibankproject.model.Project;
import com.citibankproject.repository.DeliverableRepository;
import com.citibankproject.repository.EngineerRepository;
import com.citibankproject.repository.ProjectRepository;
import com.citibankproject.repository.DeliverableDependencyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DeliverableService {

    private final DeliverableRepository deliverableRepository;
    private final EngineerRepository engineerRepository;
    private final ProjectRepository projectRepository;
    private final DeliverableDependencyRepository deliverableDependencyRepository;

    public DeliverableService(
            DeliverableRepository deliverableRepository,
            EngineerRepository engineerRepository,
            ProjectRepository projectRepository,
            DeliverableDependencyRepository deliverableDependencyRepository
    ) {
        this.deliverableRepository = deliverableRepository;
        this.engineerRepository = engineerRepository;
        this.projectRepository = projectRepository;
        this.deliverableDependencyRepository = deliverableDependencyRepository;
    }

    public List<Deliverable> findAll() {
        return deliverableRepository.findAll();
    }

    public Deliverable findById(Long id) {
        return deliverableRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Deliverable not found"));
    }

    public Deliverable create(DeliverableRequest request) {

        if (request.getProjectId() == null) {
            throw new RuntimeException("projectId is required");
        }

        Project project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new RuntimeException("Project not found"));

        Engineer engineer = null;

        if (request.getEngineerId() != null) {
            engineer = engineerRepository.findById(request.getEngineerId())
                    .orElseThrow(() -> new RuntimeException("Engineer not found"));
        }

        Deliverable d = new Deliverable();
        d.setTitle(request.getTitle());
        d.setDescription(request.getDescription());
        d.setBudget(request.getBudget());
        d.setCost(request.getCost());
        d.setCompleted(false);
        d.setProject(project);
        d.setEngineer(engineer);

        Deliverable saved = deliverableRepository.save(d);

        // handle optional dependencies if provided
        if (request.getDependsOnIds() != null && !request.getDependsOnIds().isEmpty()) {
            for (Long depId : request.getDependsOnIds()) {
                Deliverable dependsOn = deliverableRepository.findById(depId)
                        .orElseThrow(() -> new RuntimeException("Dependency deliverable not found"));

                com.citibankproject.model.DeliverableDependency dependency = new com.citibankproject.model.DeliverableDependency();
                dependency.setDeliverable(saved);
                dependency.setDependsOn(dependsOn);

                // save dependency if repository available
                if (deliverableDependencyRepository != null) {
                    deliverableDependencyRepository.save(dependency);
                }
            }
        }

        return saved;
    }

    public Deliverable update(Long id, Deliverable updated) {

        Deliverable existing = findById(id);

        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setBudget(updated.getBudget());
        existing.setCost(updated.getCost());
        existing.setCompleted(updated.getCompleted());

        return deliverableRepository.save(existing);
    }

    public void delete(Long id) {
        deliverableRepository.deleteById(id);
    }
}