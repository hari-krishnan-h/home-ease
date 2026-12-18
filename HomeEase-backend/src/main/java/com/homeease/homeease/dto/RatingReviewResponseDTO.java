package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class RatingReviewResponseDTO {

    private Long ratingId;

    private Long customerId;

    private Long technicianId;

    private Long requestId;

    private Integer rating;

    private String review;

    private LocalDateTime createdAt;
}