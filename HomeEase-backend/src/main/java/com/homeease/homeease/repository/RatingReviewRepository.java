package com.homeease.homeease.repository;

import com.homeease.homeease.entity.RatingReview;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RatingReviewRepository
        extends JpaRepository<RatingReview, Long> {

    List<RatingReview> findByTechnicianIdOrderByCreatedAtDesc(
            Long technicianId
    );

    List<RatingReview> findByCustomerId(Long customerId);

    Optional<RatingReview> findByRequestId(Long requestId);
}