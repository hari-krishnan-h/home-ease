package com.homeease.homeease.service;

import com.homeease.homeease.dto.RatingReviewRequestDTO;
import com.homeease.homeease.dto.RatingReviewResponseDTO;
import com.homeease.homeease.entity.RatingReview;
import com.homeease.homeease.repository.RatingReviewRepository;
import org.springframework.stereotype.Service;
import com.homeease.homeease.dto.RatingSummaryResponseDTO;
import com.homeease.homeease.repository.TechnicianRepository;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RatingReviewService {

    private final RatingReviewRepository ratingReviewRepository;
    private final TechnicianRepository technicianRepository;

    public RatingReviewService(
            RatingReviewRepository ratingReviewRepository,
            TechnicianRepository technicianRepository) {

        this.ratingReviewRepository = ratingReviewRepository;
        this.technicianRepository = technicianRepository;
    }

    public RatingReviewResponseDTO createReview(
            RatingReviewRequestDTO request) {

        if (request.getRating() < 1 || request.getRating() > 5) {
            throw new RuntimeException(
                    "Rating must be between 1 and 5"
            );
        }

        if (ratingReviewRepository
                .findByRequestId(request.getRequestId())
                .isPresent()) {

            throw new RuntimeException(
                    "This service request has already been rated"
            );
        }

        RatingReview ratingReview = new RatingReview();

        ratingReview.setCustomerId(request.getCustomerId());
        ratingReview.setTechnicianId(request.getTechnicianId());
        ratingReview.setRequestId(request.getRequestId());
        ratingReview.setRating(request.getRating());
        ratingReview.setReview(request.getReview());
        ratingReview.setCreatedAt(LocalDateTime.now());

        RatingReview savedReview =
                ratingReviewRepository.save(ratingReview);

        return convertToResponseDTO(savedReview);
    }

    public List<RatingReviewResponseDTO> getTechnicianReviews(
            Long technicianId) {

        return ratingReviewRepository
                .findByTechnicianIdOrderByCreatedAtDesc(technicianId)
                .stream()
                .map(this::convertToResponseDTO)
                .toList();
    }
    public RatingSummaryResponseDTO getRatingSummary(
            Long technicianId) {

        List<RatingReview> reviews =
                ratingReviewRepository
                        .findByTechnicianIdOrderByCreatedAtDesc(
                                technicianId
                        );

        RatingSummaryResponseDTO response =
                new RatingSummaryResponseDTO();

        response.setTotalReviews(
                (long) reviews.size()
        );

        if (reviews.isEmpty()) {
            response.setAverageRating(0.0);
            return response;
        }

        double average =
                reviews.stream()
                        .mapToInt(RatingReview::getRating)
                        .average()
                        .orElse(0.0);

        response.setAverageRating(
                Math.round(average * 100.0) / 100.0
        );

        return response;
    }

    public List<RatingReviewResponseDTO> getCustomerReviews(
            Long customerId) {

        return ratingReviewRepository
                .findByCustomerId(customerId)
                .stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    private RatingReviewResponseDTO convertToResponseDTO(
            RatingReview ratingReview) {

        RatingReviewResponseDTO response =
                new RatingReviewResponseDTO();

        response.setRatingId(ratingReview.getRatingId());
        response.setCustomerId(ratingReview.getCustomerId());
        response.setTechnicianId(ratingReview.getTechnicianId());
        response.setRequestId(ratingReview.getRequestId());
        response.setRating(ratingReview.getRating());
        response.setReview(ratingReview.getReview());
        response.setCreatedAt(ratingReview.getCreatedAt());

        return response;
    }
}