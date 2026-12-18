package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RatingSummaryResponseDTO {

    private Double averageRating;

    private Long totalReviews;
}