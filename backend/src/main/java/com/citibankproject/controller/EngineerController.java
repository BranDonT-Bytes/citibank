package com.citibankproject.controller;

import com.citibankproject.model.Engineer;
import com.citibankproject.model.Deliverable;
import com.citibankproject.repository.EngineerRepository;
import com.citibankproject.repository.DeliverableRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/engineers")
public class EngineerController {

    private final EngineerRepository engineerRepository;
    private final DeliverableRepository deliverableRepository;

    public EngineerController(EngineerRepository engineerRepository,
                              DeliverableRepository deliverableRepository) {
        this.engineerRepository = engineerRepository;
        this.deliverableRepository = deliverableRepository;
    }

    @GetMapping
    public List<Engineer> getAll() {
        return engineerRepository.findAll();
    }

    @GetMapping("/{id}/deliverables")
    public List<Deliverable> getDeliverables(@PathVariable Long id) {
        return deliverableRepository.findAll()
                .stream()
                .filter(d -> d.getEngineer() != null && d.getEngineer().getId().equals(id))
                .toList();
    }

    @PostMapping
    public Engineer create(@RequestBody Engineer engineer) {
        return engineerRepository.save(engineer);
    }
}