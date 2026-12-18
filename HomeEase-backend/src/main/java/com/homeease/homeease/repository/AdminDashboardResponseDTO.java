package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminDashboardResponseDTO {

    private long totalCustomers;

    private long totalTechnicians;

    private long totalServiceRequests;

    private long completedServices;

    private long pendingTechnicians;

    private long activeServiceRequests;
}