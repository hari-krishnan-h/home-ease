package com.homeease.homeease.service;

import com.homeease.homeease.dto.ServiceRequestResponseDTO;
import com.homeease.homeease.entity.Customer;
import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.entity.ServiceRequest;
import com.homeease.homeease.repository.CustomerRepository;
import com.homeease.homeease.repository.ServiceRequestRepository;
import com.homeease.homeease.repository.TechnicianRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.web.multipart.MultipartFile;
import com.homeease.homeease.service.NotificationService;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class ServiceRequestService {

    private final ServiceRequestRepository serviceRequestRepository;
    private final CustomerRepository customerRepository;
    private final ImageUploadService imageUploadService;
    private final NotificationService notificationService;
    private final TechnicianRepository technicianRepository;

    public ServiceRequestService(
            ServiceRequestRepository serviceRequestRepository,
            CustomerRepository customerRepository,
            ImageUploadService imageUploadService,
            NotificationService notificationService,
            TechnicianRepository technicianRepository) {

        this.serviceRequestRepository = serviceRequestRepository;
        this.customerRepository = customerRepository;
        this.imageUploadService = imageUploadService;
        this.notificationService = notificationService;
        this.technicianRepository = technicianRepository;
    }

    @Transactional
    public ServiceRequestResponseDTO createRequest(
            Long customerId,
            String serviceCategory,
            String description,
            String address,
            LocalDate preferredDate,
            LocalTime preferredTime,
            MultipartFile image) {

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        ServiceRequest request = new ServiceRequest();

        request.setCustomer(customer);
        request.setServiceCategory(serviceCategory);
        request.setDescription(description);
        request.setAddress(address);
        request.setPreferredDate(preferredDate);
        request.setPreferredTime(preferredTime);

        String imagePath = imageUploadService.uploadImage(image);
        request.setImagePath(imagePath);

        request.setStatus(RequestStatus.PENDING);

        ServiceRequest savedRequest =
                serviceRequestRepository.save(request);

        notificationService.createNotification(customerId, "CUSTOMER", "Your " + serviceCategory + " request has been received.");
        technicianRepository.findByServiceCategoryIgnoreCaseAndVerifiedTrue(serviceCategory).forEach(technician ->
                notificationService.createNotification(technician.getTechnicianId(), "TECHNICIAN", "New " + serviceCategory + " request in " + address + "."));

        return convertToResponseDTO(savedRequest);
    }

    public List<ServiceRequestResponseDTO> getCustomerRequests(
            Long customerId) {

        List<ServiceRequest> requests =
                serviceRequestRepository.findByCustomerCustomerId(customerId);

        return requests.stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    @Transactional
    public ServiceRequestResponseDTO updateStatus(
            Long requestId,
            RequestStatus status) {

        ServiceRequest request =
                serviceRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service request not found"));

        request.setStatus(status);

        ServiceRequest updatedRequest =
                serviceRequestRepository.save(request);

        // Create notification for the customer
        String message;

        switch (status) {
            case ACCEPTED:
                message = "Good news! Your service request has been accepted by a technician.";
                break;

            case IN_PROGRESS:
                message = "Your technician is now on the way and has started working on your service request.";
                break;

            case COMPLETED:
                message = "Your service request has been successfully completed. Thank you for choosing HomeEase!";
                break;

            default:
                message = "Your service request status has been updated to " + status + ".";
        }

        notificationService.createNotification(
                request.getCustomer().getCustomerId(),
                "CUSTOMER",
                message
        );

        return convertToResponseDTO(updatedRequest);
    }

    @Transactional(readOnly = true)
    public ServiceRequestResponseDTO getRequestById(Long requestId, Long userId, String role, String serviceCategory) {

        ServiceRequest request =
                serviceRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service request not found"));

        boolean allowed = switch (role) {
            case "ADMIN" -> true;
            case "CUSTOMER" -> request.getCustomer().getCustomerId().equals(userId);
            case "TECHNICIAN" -> (request.getTechnician() != null && request.getTechnician().getTechnicianId().equals(userId))
                    || (request.getStatus() == RequestStatus.PENDING && request.getServiceCategory().equalsIgnoreCase(serviceCategory));
            default -> false;
        };
        if (!allowed) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot access this service request");

        return convertToResponseDTO(request);
    }

    private ServiceRequestResponseDTO convertToResponseDTO(
            ServiceRequest request) {

        ServiceRequestResponseDTO response =
                new ServiceRequestResponseDTO();

        response.setRequestId(request.getRequestId());
        response.setServiceCategory(request.getServiceCategory());
        response.setDescription(request.getDescription());
        response.setAddress(request.getAddress());
        response.setStatus(request.getStatus());
        response.setPreferredDate(request.getPreferredDate());
        response.setPreferredTime(request.getPreferredTime());
        response.setImagePath(request.getImagePath());

        return response;
    }
    public List<ServiceRequestResponseDTO> searchByStatus(
            Long customerId,
            RequestStatus status) {

        List<ServiceRequest> requests =
                serviceRequestRepository
                        .findByCustomerCustomerIdAndStatus(
                                customerId,
                                status);

        return requests.stream()
                .map(this::convertToResponseDTO)
                .toList();
    }
    public List<ServiceRequestResponseDTO> searchByCategory(
            Long customerId,
            String serviceCategory) {

        List<ServiceRequest> requests =
                serviceRequestRepository
                        .findByCustomerCustomerIdAndServiceCategory(
                                customerId,
                                serviceCategory);

        return requests.stream()
                .map(this::convertToResponseDTO)
                .toList();
    }
}
