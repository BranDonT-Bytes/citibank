package com.citibankproject.service;

import com.citibankproject.model.Engineer;
import com.citibankproject.repository.EngineerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EngineerService {

    private final EngineerRepository engineerRepository;

    public EngineerService(EngineerRepository engineerRepository) {
        this.engineerRepository = engineerRepository;
    }

    public List<Engineer> findAll() {
        return engineerRepository.findAll();
    }

    public Engineer create(Engineer engineer) {
        return engineerRepository.save(engineer);
    }

    public Engineer update(Long id, Engineer updated) {
        Engineer existing = engineerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Engineer not found"));

        existing.setName(updated.getName());
        existing.setCapacity(updated.getCapacity());

        return engineerRepository.save(existing);
    }

    public void delete(Long id) {
        engineerRepository.deleteById(id);
    }
}