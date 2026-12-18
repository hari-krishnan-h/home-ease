package com.homeease.homeease.controller;

import com.homeease.homeease.dto.ReviewRequestDTO;
import com.homeease.homeease.dto.ReviewResponseDTO;
import com.homeease.homeease.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(
            ReviewService reviewService) {

        this.reviewService = reviewService;
    }

    @PostMapping
    public ResponseEntity<ReviewResponseDTO> createReview(
            @Valid @RequestBody ReviewRequestDTO request,
            @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(request.getCustomerId(), jwt);

        ReviewResponseDTO response =
                reviewService.createReview(request);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<ReviewResponseDTO>>
    getCustomerReviews(
            @PathVariable Long customerId,
            @AuthenticationPrincipal Jwt jwt) {

        requireCustomer(customerId, jwt);

        return ResponseEntity.ok(
                reviewService.getCustomerReviews(
                        customerId
                )
        );
    }

    @GetMapping("/technician/{technicianId}")
    public ResponseEntity<List<ReviewResponseDTO>>
    getTechnicianReviews(
            @PathVariable Long technicianId) {

        return ResponseEntity.ok(
                reviewService.getTechnicianReviews(
                        technicianId
                )
        );
    }

    @GetMapping("/request/{requestId}")
    public ResponseEntity<ReviewResponseDTO>
    getReviewByServiceRequest(
            @PathVariable Long requestId) {

        return ResponseEntity.ok(
                reviewService.getReviewByServiceRequest(
                        requestId
                )
        );
    }

    private void requireCustomer(Long customerId, Jwt jwt) {
        if (!"CUSTOMER".equals(jwt.getClaimAsString("role")) || !customerId.equals(((Number) jwt.getClaim("userId")).longValue())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only create or view your own reviews");
        }
    }
}
