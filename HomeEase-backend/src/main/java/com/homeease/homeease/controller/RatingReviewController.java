package com.homeease.homeease.controller;

import com.homeease.homeease.dto.RatingReviewRequestDTO;
import com.homeease.homeease.dto.RatingReviewResponseDTO;
import com.homeease.homeease.service.RatingReviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.homeease.homeease.dto.RatingSummaryResponseDTO;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@RestController
@RequestMapping("/api/ratings-reviews")
public class RatingReviewController {

    private final RatingReviewService ratingReviewService;

    public RatingReviewController(
            RatingReviewService ratingReviewService) {

        this.ratingReviewService = ratingReviewService;
    }

    @PostMapping
    public ResponseEntity<RatingReviewResponseDTO> createReview(
            @Valid @RequestBody RatingReviewRequestDTO request,
            @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(request.getCustomerId(), jwt);

        RatingReviewResponseDTO response =
                ratingReviewService.createReview(request);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/technician/{technicianId}")
    public ResponseEntity<List<RatingReviewResponseDTO>> getTechnicianReviews(
            @PathVariable Long technicianId) {

        return ResponseEntity.ok(
                ratingReviewService.getTechnicianReviews(
                        technicianId
                )
        );
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<RatingReviewResponseDTO>> getCustomerReviews(
            @PathVariable Long customerId, @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(customerId, jwt);

        return ResponseEntity.ok(
                ratingReviewService.getCustomerReviews(
                        customerId
                )
        );
    }
    @GetMapping("/technician/{technicianId}/summary")
    public ResponseEntity<RatingSummaryResponseDTO> getRatingSummary(
            @PathVariable Long technicianId) {

        return ResponseEntity.ok(
                ratingReviewService.getRatingSummary(
                        technicianId
                )
        );
    }

    private void requireCustomer(Long customerId, Jwt jwt) {
        if (!"CUSTOMER".equals(jwt.getClaimAsString("role")) || !customerId.equals(((Number) jwt.getClaim("userId")).longValue())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only access your own reviews");
        }
    }
}
