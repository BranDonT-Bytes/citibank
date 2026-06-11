package com.citibankproject.dto;

public class ProjectCreateRequest {

    private String name;
    private String description;

    private Double projectedBudget;
    private Integer projectedHours;

    private Long managerId;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Double getProjectedBudget() {
        return projectedBudget;
    }

    public void setProjectedBudget(Double projectedBudget) {
        this.projectedBudget = projectedBudget;
    }

    public Integer getProjectedHours() {
        return projectedHours;
    }

    public void setProjectedHours(Integer projectedHours) {
        this.projectedHours = projectedHours;
    }

    public Long getManagerId() {
        return managerId;
    }

    public void setManagerId(Long managerId) {
        this.managerId = managerId;
    }
}