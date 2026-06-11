package com.citibankproject.service;

import com.citibankproject.dto.DeliverableRequest;
import com.citibankproject.model.Deliverable;
import com.citibankproject.model.DeliverableDependency;
import com.citibankproject.model.Engineer;
import com.citibankproject.model.Project;
import com.citibankproject.repository.DeliverableDependencyRepository;
import com.citibankproject.repository.DeliverableRepository;
import com.citibankproject.repository.EngineerRepository;
import com.citibankproject.repository.ProjectRepository;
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

        Deliverable deliverable = new Deliverable();

        deliverable.setTitle(request.getTitle());
        deliverable.setDescription(request.getDescription());
        deliverable.setBudget(request.getBudget());
        deliverable.setCost(request.getCost());

        deliverable.setRagStatus(
                request.getRagStatus() != null
                        ? request.getRagStatus()
                        : "GREEN"
        );

        deliverable.setDueDate(request.getDueDate());

        deliverable.setCompleted(false);

        deliverable.setEngineer(engineer);

        deliverable.setProject(project);

        Deliverable saved = deliverableRepository.save(deliverable);

        if (request.getDependsOnIds() != null) {

            for (Long dependencyId : request.getDependsOnIds()) {

                Deliverable dependsOn =
                        deliverableRepository.findById(dependencyId)
                                .orElseThrow(() ->
                                        new RuntimeException(
                                                "Dependency deliverable not found: "
                                                        + dependencyId
                                        )
                                );

                DeliverableDependency dependency =
                        new DeliverableDependency();

                dependency.setDeliverable(saved);
                dependency.setDependsOn(dependsOn);

                deliverableDependencyRepository.save(dependency);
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

        existing.setRagStatus(updated.getRagStatus());
        existing.setDueDate(updated.getDueDate());

        if (updated.getEngineer() != null) {
            existing.setEngineer(updated.getEngineer());
        }

        return deliverableRepository.save(existing);
    }

    public void delete(Long id) {

        List<DeliverableDependency> dependencies =
                deliverableDependencyRepository.findAll();

        dependencies.stream()
                .filter(d ->
                        d.getDeliverable().getId().equals(id)
                                || d.getDependsOn().getId().equals(id)
                )
                .forEach(deliverableDependencyRepository::delete);

        deliverableRepository.deleteById(id);
    }
}