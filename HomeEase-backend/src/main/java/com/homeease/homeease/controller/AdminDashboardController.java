package com.homeease.homeease.controller;

import com.homeease.homeease.dto.AdminDashboardResponseDTO;
import com.homeease.homeease.service.AdminDashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminDashboardController {

    private final AdminDashboardService adminDashboardService;

    public AdminDashboardController(
            AdminDashboardService adminDashboardService) {

        this.adminDashboardService =
                adminDashboardService;
    }

    @GetMapping("/stats")
    public ResponseEntity<AdminDashboardResponseDTO>
    getDashboardStats() {

        AdminDashboardResponseDTO response =
                adminDashboardService.getDashboardStats();

        return ResponseEntity.ok(response);
    }
}