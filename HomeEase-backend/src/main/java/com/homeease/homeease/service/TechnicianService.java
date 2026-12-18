package com.homeease.homeease.service;

import com.homeease.homeease.dto.ServiceRequestResponseDTO;
import com.homeease.homeease.dto.TechnicianLoginRequestDTO;
import com.homeease.homeease.dto.TechnicianRequestDTO;
import com.homeease.homeease.dto.TechnicianResponseDTO;
import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.entity.ServiceRequest;
import com.homeease.homeease.entity.Technician;
import com.homeease.homeease.repository.ServiceRequestRepository;
import com.homeease.homeease.repository.TechnicianRepository;
import com.homeease.homeease.service.NotificationService;
import com.homeease.homeease.security.JwtService;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class TechnicianService {

    private final TechnicianRepository technicianRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final ServiceRequestRepository serviceRequestRepository;
    private final NotificationService notificationService;

    public TechnicianService(
            TechnicianRepository technicianRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            ServiceRequestRepository serviceRequestRepository,
            NotificationService notificationService) {

        this.technicianRepository = technicianRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.serviceRequestRepository = serviceRequestRepository;
        this.notificationService = notificationService;
    }

    // =========================
    // CREATE TECHNICIAN
    // =========================

    public TechnicianResponseDTO createTechnician(
            TechnicianRequestDTO request) {

        String email=request.getEmail().trim().toLowerCase();
        if(technicianRepository.findByEmail(email).isPresent()) throw new ResponseStatusException(HttpStatus.CONFLICT,"A professional account with this email already exists");

        Technician technician = new Technician();

        technician.setName(request.getName());
        technician.setEmail(email);
        technician.setPhone(request.getPhone());

        technician.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        technician.setServiceCategory(
                request.getServiceCategory()
        );

        technician.setAddress(request.getAddress());

        // New technicians require admin verification
        technician.setVerified(false);

        Technician savedTechnician =
                technicianRepository.save(technician);

        return convertTechnicianToResponseDTO(
                savedTechnician
        );
    }

    // =========================
    // TECHNICIAN LOGIN
    // =========================

    public TechnicianResponseDTO loginTechnician(
            TechnicianLoginRequestDTO request) {

        Technician technician =
                technicianRepository.findByEmail(request.getEmail().trim().toLowerCase())
                        .orElseThrow(() ->
                                new BadCredentialsException(
                                        "Invalid email or password"
                                )
                        );

        if (!passwordEncoder.matches(
                request.getPassword(),
                technician.getPassword())) {

            throw new BadCredentialsException(
                    "Invalid email or password"
            );
        }

        if (!technician.isVerified()) {
            throw new org.springframework.security.authentication.DisabledException("Your profile is waiting for HomeEase verification.");
        }
        String token = jwtService.generateToken(technician.getEmail(), "TECHNICIAN", technician.getTechnicianId(), technician.getServiceCategory());

        TechnicianResponseDTO response =
                convertTechnicianToResponseDTO(
                        technician
                );

        response.setToken(token);

        return response;
    }

    // =========================
    // SERVICE REQUESTS BY CATEGORY
    // =========================

    public List<ServiceRequestResponseDTO>
    getServiceRequestsByCategory(
            String serviceCategory) {

        List<ServiceRequest> requests = serviceRequestRepository
                .findByServiceCategoryAndStatus(serviceCategory, RequestStatus.PENDING);

        return requests.stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    // =========================
    // ASSIGNED JOBS
    // =========================

    public List<ServiceRequestResponseDTO> getAssignedJobs(
            Long technicianId) {

        List<ServiceRequest> requests =
                serviceRequestRepository
                        .findByTechnicianTechnicianId(
                                technicianId
                        );

        return requests.stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    // =========================
    // COMPLETED HISTORY
    // =========================

    public List<ServiceRequestResponseDTO> getCompletedHistory(
            Long technicianId) {

        List<ServiceRequest> requests =
                serviceRequestRepository
                        .findByTechnicianTechnicianIdAndStatus(
                                technicianId,
                                RequestStatus.COMPLETED
                        );

        return requests.stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    // =========================
    // UPDATE REQUEST STATUS
    // =========================

    @Transactional
    public ServiceRequestResponseDTO updateRequestStatus(
            Long requestId,
            Long technicianId,
            RequestStatus newStatus) {

        ServiceRequest request =
                serviceRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service request not found"
                                )
                        );

        Technician technician =
                technicianRepository.findById(technicianId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Technician not found"
                                )
                        );

        if (!request.getServiceCategory().equalsIgnoreCase(technician.getServiceCategory())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This request does not match your service category");
        }

        RequestStatus currentStatus =
                request.getStatus();

        if (currentStatus == RequestStatus.PENDING &&
                newStatus == RequestStatus.ACCEPTED) {

            request.setTechnician(technician);
            request.setStatus(RequestStatus.ACCEPTED);

        } else if (currentStatus == RequestStatus.PENDING &&
                newStatus == RequestStatus.REJECTED) {

            request.setStatus(RequestStatus.REJECTED);

        } else if (currentStatus == RequestStatus.ACCEPTED &&
                newStatus == RequestStatus.IN_PROGRESS) {

            if (request.getTechnician() == null ||
                    !request.getTechnician()
                            .getTechnicianId()
                            .equals(technicianId)) {

                throw new RuntimeException(
                        "Only the assigned technician can update this request"
                );
            }

            request.setStatus(
                    RequestStatus.IN_PROGRESS
            );

        } else if (currentStatus == RequestStatus.IN_PROGRESS &&
                newStatus == RequestStatus.COMPLETED) {

            if (request.getTechnician() == null ||
                    !request.getTechnician()
                            .getTechnicianId()
                            .equals(technicianId)) {

                throw new RuntimeException(
                        "Only the assigned technician can update this request"
                );
            }

            request.setStatus(
                    RequestStatus.COMPLETED
            );

        } else {

            throw new RuntimeException(
                    "Invalid status transition from "
                            + currentStatus
                            + " to "
                            + newStatus
            );
        }

        ServiceRequest updatedRequest =
                serviceRequestRepository.save(request);

        notificationService.createNotification(
                request.getCustomer().getCustomerId(),
                "CUSTOMER",
                "Your " + request.getServiceCategory() + " request is now " + newStatus.name().replace('_', ' ').toLowerCase() + "."
        );

        return convertToResponseDTO(
                updatedRequest
        );
    }

    // =========================
    // ADMIN - PENDING TECHNICIANS
    // =========================

    public List<TechnicianResponseDTO>
    getPendingTechnicians() {

        return technicianRepository
                .findByVerifiedFalse()
                .stream()
                .map(this::convertTechnicianToResponseDTO)
                .toList();
    }

    // =========================
    // ADMIN - VERIFY TECHNICIAN
    // =========================

    public TechnicianResponseDTO verifyTechnician(
            Long technicianId,
            boolean verified) {

        Technician technician =
                technicianRepository.findById(
                                technicianId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Technician not found"
                                )
                        );

        technician.setVerified(verified);

        Technician updatedTechnician =
                technicianRepository.save(
                        technician
                );

        return convertTechnicianToResponseDTO(
                updatedTechnician
        );
    }

    // =========================
    // TECHNICIAN RESPONSE DTO
    // =========================

    private TechnicianResponseDTO
    convertTechnicianToResponseDTO(
            Technician technician) {

        TechnicianResponseDTO response =
                new TechnicianResponseDTO();

        response.setTechnicianId(
                technician.getTechnicianId()
        );

        response.setName(
                technician.getName()
        );

        response.setEmail(
                technician.getEmail()
        );

        response.setPhone(
                technician.getPhone()
        );

        response.setServiceCategory(
                technician.getServiceCategory()
        );

        response.setAddress(
                technician.getAddress()
        );

        response.setVerified(
                technician.isVerified()
        );

        return response;
    }

    // =========================
    // SERVICE REQUEST RESPONSE DTO
    // =========================

    private ServiceRequestResponseDTO
    convertToResponseDTO(
            ServiceRequest request) {

        ServiceRequestResponseDTO response =
                new ServiceRequestResponseDTO();

        response.setRequestId(
                request.getRequestId()
        );

        response.setServiceCategory(
                request.getServiceCategory()
        );

        response.setDescription(
                request.getDescription()
        );

        response.setAddress(
                request.getAddress()
        );

        response.setStatus(
                request.getStatus()
        );

        response.setPreferredDate(
                request.getPreferredDate()
        );

        response.setPreferredTime(
                request.getPreferredTime()
        );

        response.setImagePath(
                request.getImagePath()
        );

        return response;
    }
}
