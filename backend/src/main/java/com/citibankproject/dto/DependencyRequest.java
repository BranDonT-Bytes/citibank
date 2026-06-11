package com.citibankproject.dto;

public class DependencyRequest {

    private Long deliverableId;
    private Long dependsOnId;

    public Long getDeliverableId() {
        return deliverableId;
    }

    public void setDeliverableId(Long deliverableId) {
        this.deliverableId = deliverableId;
    }

    public Long getDependsOnId() {
        return dependsOnId;
    }

    public void setDependsOnId(Long dependsOnId) {
        this.dependsOnId = dependsOnId;
    }
}