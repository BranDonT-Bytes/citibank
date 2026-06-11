package com.citibankproject.controller;

import com.citibankproject.model.DeliverableDependency;
import com.citibankproject.service.DependencyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dependencies")
@CrossOrigin(origins = "*")
public class DependencyController {

private final DependencyService dependencyService;

public DependencyController(DependencyService dependencyService) {
    this.dependencyService = dependencyService;
}

@PostMapping
public ResponseEntity<DeliverableDependency> createDependency(
        @RequestParam Long deliverableId,
        @RequestParam Long dependsOnId
) {
    return ResponseEntity.ok(
            dependencyService.createDependency(
                    deliverableId,
                    dependsOnId
            )
    );
}

@GetMapping
public ResponseEntity<List<DeliverableDependency>> getAllDependencies() {
    return ResponseEntity.ok(
            dependencyService.findAll()
    );
}

}
