package com.citibankproject.dto;

import com.citibankproject.model.RagStatus;

public class ProjectSummaryDTO {

    private Long projectId;
    private String projectName;

    private RagStatus ragStatus;

    private Double projectedBudget;
    private Integer projectedHours;

    private String managerName;

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public RagStatus getRagStatus() {
        return ragStatus;
    }

    public void setRagStatus(RagStatus ragStatus) {
        this.ragStatus = ragStatus;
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

    public String getManagerName() {
        return managerName;
    }

    public void setManagerName(String managerName) {
        this.managerName = managerName;
    }
}