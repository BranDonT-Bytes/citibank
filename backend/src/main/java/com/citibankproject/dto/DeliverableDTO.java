package com.citibankproject.dto;

import com.citibankproject.model.Deliverable;

public class DeliverableDTO {

    private Long id;
    private String title;
    private String description;
    private Double budget;
    private Double cost;
    private Boolean completed;

    public DeliverableDTO() {}

    public DeliverableDTO(Deliverable d) {
        this.id = d.getId();
        this.title = d.getTitle();
        this.description = d.getDescription();
        this.budget = d.getBudget();
        this.cost = d.getCost();
        this.completed = d.getCompleted();
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public Double getBudget() { return budget; }
    public Double getCost() { return cost; }
    public Boolean getCompleted() { return completed; }
}