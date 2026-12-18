package com.homeease.homeease.service;

import com.homeease.homeease.dto.AdminDashboardResponseDTO;
import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.repository.CustomerRepository;
import com.homeease.homeease.repository.ServiceRequestRepository;
import com.homeease.homeease.repository.TechnicianRepository;
import org.springframework.stereotype.Service;

@Service
public class AdminDashboardService {

    private final CustomerRepository customerRepository;
    private final TechnicianRepository technicianRepository;
    private final ServiceRequestRepository serviceRequestRepository;

    public AdminDashboardService(
            CustomerRepository customerRepository,
            TechnicianRepository technicianRepository,
            ServiceRequestRepository serviceRequestRepository) {

        this.customerRepository = customerRepository;
        this.technicianRepository = technicianRepository;
        this.serviceRequestRepository = serviceRequestRepository;
    }

    public AdminDashboardResponseDTO getDashboardStats() {

        AdminDashboardResponseDTO response =
                new AdminDashboardResponseDTO();

        long totalCustomers =
                customerRepository.count();

        long totalTechnicians =
                technicianRepository.count();

        long totalServiceRequests =
                serviceRequestRepository.count();

        long completedServices =
                serviceRequestRepository
                        .findAll()
                        .stream()
                        .filter(request ->
                                request.getStatus()
                                        == RequestStatus.COMPLETED)
                        .count();

        long pendingTechnicians =
                technicianRepository
                        .findByVerifiedFalse()
                        .size();

        long activeServiceRequests =
                serviceRequestRepository
                        .findAll()
                        .stream()
                        .filter(request ->
                                request.getStatus()
                                        == RequestStatus.PENDING
                                        || request.getStatus()
                                        == RequestStatus.ACCEPTED
                                        || request.getStatus()
                                        == RequestStatus.IN_PROGRESS)
                        .count();

        response.setTotalCustomers(totalCustomers);
        response.setTotalTechnicians(totalTechnicians);
        response.setTotalServiceRequests(totalServiceRequests);
        response.setCompletedServices(completedServices);
        response.setPendingTechnicians(pendingTechnicians);
        response.setActiveServiceRequests(activeServiceRequests);

        return response;
    }
}