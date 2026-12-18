package com.homeease.homeease.controller;

import com.homeease.homeease.dto.ServiceRequestRequestDTO;
import com.homeease.homeease.dto.ServiceRequestResponseDTO;
import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.service.ServiceRequestService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/service-requests")
public class ServiceRequestController {

    private final ServiceRequestService serviceRequestService;

    public ServiceRequestController(
            ServiceRequestService serviceRequestService) {

        this.serviceRequestService = serviceRequestService;
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<ServiceRequestResponseDTO>> getCustomerRequests(
            @PathVariable Long customerId, @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(customerId, jwt);

        List<ServiceRequestResponseDTO> requests =
                serviceRequestService.getCustomerRequests(customerId);

        return ResponseEntity.ok(requests);
    }
    @GetMapping("/customer/{customerId}/search")
    public ResponseEntity<List<ServiceRequestResponseDTO>> searchByStatus(
            @PathVariable Long customerId,
            @RequestParam RequestStatus status,
            @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(customerId, jwt);

        List<ServiceRequestResponseDTO> requests =
                serviceRequestService.searchByStatus(
                        customerId,
                        status
                );

        return ResponseEntity.ok(requests);
    }

    @GetMapping("/{requestId}")
    public ResponseEntity<ServiceRequestResponseDTO> getRequestById(
            @PathVariable Long requestId, @AuthenticationPrincipal Jwt jwt) {

        ServiceRequestResponseDTO response =
                serviceRequestService.getRequestById(requestId, userId(jwt), jwt.getClaimAsString("role"), jwt.getClaimAsString("serviceCategory"));

        return ResponseEntity.ok(response);
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ServiceRequestResponseDTO createJsonRequest(
            @Valid @RequestBody ServiceRequestRequestDTO request, @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(request.getCustomerId(), jwt);

        return serviceRequestService.createRequest(
                request.getCustomerId(), request.getServiceCategory(), request.getDescription(),
                request.getAddress(), request.getPreferredDate(), request.getPreferredTime(), null);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ServiceRequestResponseDTO createMultipartRequest(
            @Valid @ModelAttribute ServiceRequestRequestDTO request,
            @RequestPart(value = "image", required = false) MultipartFile image,
            @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(request.getCustomerId(), jwt);

        return serviceRequestService.createRequest(request.getCustomerId(), request.getServiceCategory(),
                request.getDescription(), request.getAddress(), request.getPreferredDate(),
                request.getPreferredTime(), image);
    }
    @GetMapping("/customer/{customerId}/search/category")
    public ResponseEntity<List<ServiceRequestResponseDTO>> searchByCategory(
            @PathVariable Long customerId,
            @RequestParam String serviceCategory,
            @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(customerId, jwt);

        List<ServiceRequestResponseDTO> requests =
                serviceRequestService.searchByCategory(
                        customerId,
                        serviceCategory
                );

        return ResponseEntity.ok(requests);
    }

    private void requireCustomer(Long customerId, Jwt jwt) {
        if ("CUSTOMER".equals(jwt.getClaimAsString("role")) && !userId(jwt).equals(customerId)) {
            throw new ResponseStatusException(org.springframework.http.HttpStatus.FORBIDDEN, "You can only access your own service requests");
        }
    }

    private Long userId(Jwt jwt) { return ((Number) jwt.getClaim("userId")).longValue(); }
}
