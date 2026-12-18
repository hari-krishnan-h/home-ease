package com.homeease.homeease.controller;

import com.homeease.homeease.dto.AdminRequestDTO;
import com.homeease.homeease.dto.AdminResponseDTO;
import com.homeease.homeease.dto.AdminLoginRequestDTO;
import com.homeease.homeease.dto.TechnicianResponseDTO;
import com.homeease.homeease.service.AdminService;
import com.homeease.homeease.service.TechnicianService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/admins")
public class AdminController {

    private final AdminService adminService;
    private final TechnicianService technicianService;

    public AdminController(
            AdminService adminService,
            TechnicianService technicianService) {

        this.adminService = adminService;
        this.technicianService = technicianService;
    }

    // =========================
    // CREATE ADMIN
    // =========================

    @PostMapping
    public ResponseEntity<AdminResponseDTO> createAdmin(
            @Valid @RequestBody AdminRequestDTO request) {

        AdminResponseDTO response =
                adminService.createAdmin(request);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AdminResponseDTO> login(@jakarta.validation.Valid @RequestBody AdminLoginRequestDTO request) {
        return ResponseEntity.ok(adminService.loginAdmin(request));
    }

    // =========================
    // GET ADMIN
    // =========================

    @GetMapping("/{adminId}")
    public ResponseEntity<AdminResponseDTO> getAdminById(
            @PathVariable Long adminId) {

        return ResponseEntity.ok(
                adminService.getAdminById(adminId)
        );
    }

    // =========================
    // GET PENDING TECHNICIANS
    // =========================

    @GetMapping("/technicians/pending")
    public ResponseEntity<List<TechnicianResponseDTO>>
    getPendingTechnicians() {

        return ResponseEntity.ok(
                technicianService.getPendingTechnicians()
        );
    }

    // =========================
    // VERIFY TECHNICIAN
    // =========================

    @PutMapping("/technicians/{technicianId}/verification")
    public ResponseEntity<TechnicianResponseDTO>
    verifyTechnician(
            @PathVariable Long technicianId,
            @RequestParam boolean verified) {

        return ResponseEntity.ok(
                technicianService.verifyTechnician(
                        technicianId,
                        verified
                )
        );
    }
}
