package com.citibankproject.model;

import jakarta.persistence.*;

@Entity
public class DeliverableDependency {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Deliverable deliverable;

    @ManyToOne
    private Deliverable dependsOn;

    public Long getId() {
        return id;
    }

    public Deliverable getDeliverable() {
        return deliverable;
    }

    public void setDeliverable(Deliverable deliverable) {
        this.deliverable = deliverable;
    }

    public Deliverable getDependsOn() {
        return dependsOn;
    }

    public void setDependsOn(Deliverable dependsOn) {
        this.dependsOn = dependsOn;
    }
}