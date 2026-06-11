package com.citibankproject.service;

import com.citibankproject.model.Deliverable;
import com.citibankproject.model.DeliverableDependency;
import com.citibankproject.repository.DeliverableDependencyRepository;
import com.citibankproject.repository.DeliverableRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DependencyService {

private final DeliverableRepository deliverableRepository;
private final DeliverableDependencyRepository dependencyRepository;

public DependencyService(
        DeliverableRepository deliverableRepository,
        DeliverableDependencyRepository dependencyRepository
) {
    this.deliverableRepository = deliverableRepository;
    this.dependencyRepository = dependencyRepository;
}

public List<DeliverableDependency> findAll() {
    return dependencyRepository.findAll();
}

public DeliverableDependency createDependency(
        Long deliverableId,
        Long dependsOnId
) {

    Deliverable deliverable =
            deliverableRepository.findById(deliverableId)
                    .orElseThrow(() ->
                            new RuntimeException("Deliverable not found"));

    Deliverable dependsOn =
            deliverableRepository.findById(dependsOnId)
                    .orElseThrow(() ->
                            new RuntimeException("Dependency deliverable not found"));

    DeliverableDependency dep =
            new DeliverableDependency();

    dep.setDeliverable(deliverable);
    dep.setDependsOn(dependsOn);

    return dependencyRepository.save(dep);
}

}
