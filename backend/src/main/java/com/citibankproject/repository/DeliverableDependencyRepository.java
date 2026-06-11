package com.citibankproject.repository;

import com.citibankproject.model.DeliverableDependency;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DeliverableDependencyRepository extends JpaRepository<DeliverableDependency, Long> {
}