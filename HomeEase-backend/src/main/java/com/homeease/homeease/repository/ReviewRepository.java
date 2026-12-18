package com.homeease.homeease.repository;

import com.homeease.homeease.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReviewRepository
        extends JpaRepository<Review, Long> {

    Optional<Review> findByServiceRequestRequestId(
            Long requestId
    );

    List<Review> findByTechnicianTechnicianId(
            Long technicianId
    );

    List<Review> findByCustomerCustomerId(
            Long customerId
    );

    boolean existsByServiceRequestRequestId(
            Long requestId
    );
}