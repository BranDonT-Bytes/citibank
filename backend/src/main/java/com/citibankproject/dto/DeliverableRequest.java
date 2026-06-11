package com.citibankproject.dto;

import java.util.List;

public class DeliverableRequest {

    private String title;
    private String description;
    private Double budget;
    private Double cost;

    private String ragStatus;

    private String dueDate;

    private Long projectId;

    private Long engineerId;

    private List<Long> dependsOnIds;

    public DeliverableRequest() {
    }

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

    public String getRagStatus() {
        return ragStatus;
    }

    public void setRagStatus(String ragStatus) {
        this.ragStatus = ragStatus;
    }

    public String getDueDate() {
        return dueDate;
    }

    public void setDueDate(String dueDate) {
        this.dueDate = dueDate;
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

    public List<Long> getDependsOnIds() {
        return dependsOnIds;
    }

    public void setDependsOnIds(List<Long> dependsOnIds) {
        this.dependsOnIds = dependsOnIds;
    }
}