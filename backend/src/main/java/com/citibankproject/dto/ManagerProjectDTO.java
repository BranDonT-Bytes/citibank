package com.citibankproject.dto;

import java.util.List;
import com.citibankproject.model.RagStatus;

public class ManagerProjectDTO {

    private Long projectId;
    private String projectName;

    private RagStatus ragStatus;

    private Double usedBudget;
    private Double projectedBudget;

    private Integer usedHours;
    private Integer projectedHours;

    private List<DeliverableDTO> deliverables;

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

    public Double getUsedBudget() {
        return usedBudget;
    }

    public void setUsedBudget(Double usedBudget) {
        this.usedBudget = usedBudget;
    }

    public Double getProjectedBudget() {
        return projectedBudget;
    }

    public void setProjectedBudget(Double projectedBudget) {
        this.projectedBudget = projectedBudget;
    }

    public Integer getUsedHours() {
        return usedHours;
    }

    public void setUsedHours(Integer usedHours) {
        this.usedHours = usedHours;
    }

    public Integer getProjectedHours() {
        return projectedHours;
    }

    public void setProjectedHours(Integer projectedHours) {
        this.projectedHours = projectedHours;
    }

    public List<DeliverableDTO> getDeliverables() {
        return deliverables;
    }

    public void setDeliverables(List<DeliverableDTO> deliverables) {
        this.deliverables = deliverables;
    }
}