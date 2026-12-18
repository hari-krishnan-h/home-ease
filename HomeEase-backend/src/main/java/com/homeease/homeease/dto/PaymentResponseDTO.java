package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class PaymentResponseDTO {

    private Long paymentId;
    private Long requestId;
    private Double amount;
    private String paymentStatus;
    private LocalDateTime paymentDate;
}