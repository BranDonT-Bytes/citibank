package com.citibankproject.dto;

public class DeliverableRequest {

    private String title;
    private String description;
    private Double budget;
    private Double cost;
    private Long projectId;
    private Long engineerId;
    private java.util.List<Long> dependsOnIds;

    public DeliverableRequest() {}

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Double getBudget() {
        return budget;
    }

    public void setBudget(Double budget) {
        this.budget = budget;
    }

    public Double getCost() {
        return cost;
    }

    public void setCost(Double cost) {
        this.cost = cost;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getEngineerId() {
        return engineerId;
    }

    public void setEngineerId(Long engineerId) {
        this.engineerId = engineerId;
    }

    public java.util.List<Long> getDependsOnIds() {
        return dependsOnIds;
    }

    public void setDependsOnIds(java.util.List<Long> dependsOnIds) {
        this.dependsOnIds = dependsOnIds;
    }
}