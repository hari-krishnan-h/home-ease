package com.homeease.homeease.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RatingReviewRequestDTO {

    @NotNull private Long customerId;

    @NotNull private Long technicianId;

    @NotNull private Long requestId;

    @NotNull @Min(1) @Max(5) private Integer rating;

    @Size(max=1000) private String review;
}
