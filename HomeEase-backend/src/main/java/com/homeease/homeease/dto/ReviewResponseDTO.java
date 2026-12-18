package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class ReviewResponseDTO {

    private Long reviewId;

    private Long customerId;
    private String customerName;

    private Long technicianId;
    private String technicianName;

    private Long serviceRequestId;

    private Integer rating;

    private String comment;

    private LocalDateTime createdAt;
}
