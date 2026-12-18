package com.homeease.homeease.repository;

import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.entity.ServiceRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {

    List<ServiceRequest> findByCustomerCustomerId(Long customerId);

    List<ServiceRequest> findByCustomerCustomerIdAndStatus(
            Long customerId,
            RequestStatus status);

    List<ServiceRequest> findByCustomerCustomerIdAndServiceCategory(
            Long customerId,
            String serviceCategory);

    List<ServiceRequest> findByServiceCategory(
            String serviceCategory);

    List<ServiceRequest> findByServiceCategoryAndStatus(String serviceCategory, RequestStatus status);

    List<ServiceRequest> findByTechnicianTechnicianId(
            Long technicianId);

    List<ServiceRequest> findByTechnicianTechnicianIdAndStatus(
            Long technicianId,
            RequestStatus status);
}
