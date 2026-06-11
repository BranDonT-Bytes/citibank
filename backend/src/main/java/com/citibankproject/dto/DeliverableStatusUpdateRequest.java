package com.citibankproject.dto;

import com.citibankproject.model.DeliverableStatus;

public class DeliverableStatusUpdateRequest {

    private DeliverableStatus status;

    private Double actualBudget;

    private Integer actualHours;

    public DeliverableStatus getStatus() {
        return status;
    }

    public void setStatus(DeliverableStatus status) {
        this.status = status;
    }

    public Double getActualBudget() {
        return actualBudget;
    }

    public void setActualBudget(Double actualBudget) {
        this.actualBudget = actualBudget;
    }

    public Integer getActualHours() {
        return actualHours;
    }

    public void setActualHours(Integer actualHours) {
        this.actualHours = actualHours;
    }
}