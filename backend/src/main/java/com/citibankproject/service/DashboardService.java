package com.citibankproject.service;

import com.citibankproject.dto.ManagerProjectDTO;

import java.util.List;

public interface DashboardService {

    List<ManagerProjectDTO> getManagerDashboard(
            Long managerId);
}