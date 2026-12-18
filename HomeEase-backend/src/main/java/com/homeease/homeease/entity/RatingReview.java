package com.homeease.homeease.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "ratings_reviews")
@Getter
@Setter
public class RatingReview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long ratingId;

    private Long customerId;

    private Long technicianId;

    private Long requestId;

    private Integer rating;

    @Column(length = 1000)
    private String review;

    private LocalDateTime createdAt;
}