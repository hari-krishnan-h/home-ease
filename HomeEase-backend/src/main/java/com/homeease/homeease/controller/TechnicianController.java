package com.homeease.homeease.controller;

import com.homeease.homeease.dto.ServiceRequestResponseDTO;
import com.homeease.homeease.dto.TechnicianLoginRequestDTO;
import com.homeease.homeease.dto.TechnicianRequestDTO;
import com.homeease.homeease.dto.TechnicianResponseDTO;
import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.service.TechnicianService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@RestController
@RequestMapping("/api/technicians")
public class TechnicianController {

    private final TechnicianService technicianService;

    public TechnicianController(TechnicianService technicianService) {
        this.technicianService = technicianService;
    }

    @PostMapping
    public ResponseEntity<TechnicianResponseDTO> createTechnician(
            @Valid @RequestBody TechnicianRequestDTO request) {

        TechnicianResponseDTO response =
                technicianService.createTechnician(request);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<TechnicianResponseDTO> loginTechnician(
            @Valid @RequestBody TechnicianLoginRequestDTO request) {

        TechnicianResponseDTO response =
                technicianService.loginTechnician(request);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/requests")
    public ResponseEntity<List<ServiceRequestResponseDTO>> getServiceRequests(
            @RequestParam String serviceCategory, @AuthenticationPrincipal Jwt jwt) {

        if (!serviceCategory.equalsIgnoreCase(jwt.getClaimAsString("serviceCategory"))) throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You can only browse requests in your service category");

        List<ServiceRequestResponseDTO> requests =
                technicianService.getServiceRequestsByCategory(
                        serviceCategory
                );

        return ResponseEntity.ok(requests);
    }

    @PutMapping("/requests/{requestId}/status")
    public ResponseEntity<ServiceRequestResponseDTO> updateRequestStatus(
            @PathVariable Long requestId,
            @RequestParam Long technicianId,
            @RequestParam RequestStatus status,
            @AuthenticationPrincipal Jwt jwt) {

        requireTechnician(technicianId, jwt);

        ServiceRequestResponseDTO response =
                technicianService.updateRequestStatus(
                        requestId,
                        technicianId,
                        status
                );

        return ResponseEntity.ok(response);
    }
    @GetMapping("/{technicianId}/jobs")
    public ResponseEntity<List<ServiceRequestResponseDTO>> getAssignedJobs(
            @PathVariable Long technicianId, @AuthenticationPrincipal Jwt jwt) {

        requireTechnician(technicianId, jwt);

        List<ServiceRequestResponseDTO> jobs =
                technicianService.getAssignedJobs(technicianId);

        return ResponseEntity.ok(jobs);
    }
    @GetMapping("/{technicianId}/history")
    public ResponseEntity<List<ServiceRequestResponseDTO>> getCompletedHistory(
            @PathVariable Long technicianId, @AuthenticationPrincipal Jwt jwt) {

        requireTechnician(technicianId, jwt);

        List<ServiceRequestResponseDTO> history =
                technicianService.getCompletedHistory(technicianId);

        return ResponseEntity.ok(history);
    }

    private void requireTechnician(Long technicianId, Jwt jwt) {
        if (((Number) jwt.getClaim("userId")).longValue() != technicianId) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You can only access your own technician profile");
        }
    }
}
