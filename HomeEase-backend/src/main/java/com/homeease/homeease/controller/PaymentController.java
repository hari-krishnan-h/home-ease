package com.homeease.homeease.controller;

import com.homeease.homeease.dto.PaymentResponseDTO;
import com.homeease.homeease.entity.Payment;
import com.homeease.homeease.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    public ResponseEntity<PaymentResponseDTO> createPayment(
            @RequestParam Long requestId,
            @AuthenticationPrincipal Jwt jwt) {

        Payment payment =
                paymentService.createPayment(
                        requestId,
                        userId(jwt)
                );

        return ResponseEntity.ok(convertToResponseDTO(payment));
    }

    @PostMapping("/demo-checkout")
    public ResponseEntity<PaymentResponseDTO> completeDemoPayment(
            @RequestParam Long requestId,
            @AuthenticationPrincipal Jwt jwt) {
        Payment payment = paymentService.completeDemoPayment(requestId, userId(jwt));
        return ResponseEntity.ok(convertToResponseDTO(payment));
    }

    @PutMapping("/{paymentId}/status")
    public ResponseEntity<PaymentResponseDTO> updatePaymentStatus(
            @PathVariable Long paymentId,
            @RequestParam String paymentStatus) {

        Payment payment =
                paymentService.updatePaymentStatus(
                        paymentId,
                        paymentStatus
                );

        return ResponseEntity.ok(convertToResponseDTO(payment));
    }

    @GetMapping("/request/{requestId}")
    public ResponseEntity<PaymentResponseDTO> getPaymentByRequestId(
            @PathVariable Long requestId, @AuthenticationPrincipal Jwt jwt) {

        Payment payment =
                paymentService.getPaymentByRequestId(
                        requestId, userId(jwt), jwt.getClaimAsString("role")
                );

        return ResponseEntity.ok(convertToResponseDTO(payment));
    }
    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<PaymentResponseDTO>> getCustomerPaymentHistory(
            @PathVariable Long customerId, @AuthenticationPrincipal Jwt jwt) {

        if("CUSTOMER".equals(jwt.getClaimAsString("role")) && !userId(jwt).equals(customerId)) throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You can only view your own payment history");

        List<Payment> payments =
                paymentService.getCustomerPaymentHistory(
                        customerId
                );

        return ResponseEntity.ok(
                payments.stream()
                        .map(this::convertToResponseDTO)
                        .toList()
        );
    }

    private PaymentResponseDTO convertToResponseDTO(
            Payment payment) {

        PaymentResponseDTO response =
                new PaymentResponseDTO();

        response.setPaymentId(
                payment.getPaymentId()
        );

        response.setRequestId(
                payment.getServiceRequest().getRequestId()
        );

        response.setAmount(
                payment.getAmount()
        );

        response.setPaymentStatus(
                payment.getPaymentStatus()
        );

        response.setPaymentDate(
                payment.getPaymentDate()
        );

        return response;
    }

    private Long userId(Jwt jwt) { return ((Number)jwt.getClaim("userId")).longValue(); }
}
