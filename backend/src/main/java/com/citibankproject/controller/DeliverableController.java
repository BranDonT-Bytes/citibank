package com.citibankproject.controller;

import com.citibankproject.dto.DeliverableRequest;
import com.citibankproject.model.Deliverable;
import com.citibankproject.service.DeliverableService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/deliverables")
public class DeliverableController {

    private final DeliverableService deliverableService;

    public DeliverableController(DeliverableService deliverableService) {
        this.deliverableService = deliverableService;
    }

    @GetMapping
    public List<Deliverable> getAll() {
        return deliverableService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Deliverable> getById(@PathVariable Long id) {
        return ResponseEntity.ok(deliverableService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Deliverable> create(@RequestBody DeliverableRequest request) {
        return ResponseEntity.ok(deliverableService.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Deliverable> update(
            @PathVariable Long id,
            @RequestBody Deliverable request) {

        return ResponseEntity.ok(deliverableService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        deliverableService.delete(id);
        return ResponseEntity.noContent().build();
    }
}