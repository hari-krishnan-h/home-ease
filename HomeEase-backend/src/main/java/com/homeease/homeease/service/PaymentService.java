package com.homeease.homeease.service;

import com.homeease.homeease.entity.Payment;
import com.homeease.homeease.entity.RequestStatus;
import com.homeease.homeease.entity.ServiceRequest;
import com.homeease.homeease.repository.PaymentRepository;
import com.homeease.homeease.repository.ServiceRequestRepository;
import com.homeease.homeease.dto.PaymentResponseDTO;
import org.springframework.stereotype.Service;
import java.util.List;

import java.time.LocalDateTime;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final ServiceRequestRepository serviceRequestRepository;

    public PaymentService(
            PaymentRepository paymentRepository,
            ServiceRequestRepository serviceRequestRepository) {

        this.paymentRepository = paymentRepository;
        this.serviceRequestRepository = serviceRequestRepository;
    }

    public Payment createPayment(Long requestId, Long customerId) {

        ServiceRequest serviceRequest =
                serviceRequestRepository.findById(requestId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service request not found"
                                ));

        if (serviceRequest.getStatus() != RequestStatus.COMPLETED) throw new ResponseStatusException(HttpStatus.CONFLICT, "Payment can only be created after service completion");
        if (!serviceRequest.getCustomer().getCustomerId().equals(customerId)) throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You can only pay for your own service request");

        if (paymentRepository
                .findByServiceRequestRequestId(requestId)
                .isPresent()) {

            throw new RuntimeException(
                    "Payment already exists for this request"
            );
        }

        Payment payment = new Payment();

        payment.setServiceRequest(serviceRequest);
        payment.setAmount(priceFor(serviceRequest.getServiceCategory()));
        payment.setPaymentStatus("PENDING");
        payment.setPaymentDate(LocalDateTime.now());

        return paymentRepository.save(payment);
    }

    @Transactional
    public Payment completeDemoPayment(Long requestId, Long customerId) {
        ServiceRequest request = serviceRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Service request not found"));
        if (!request.getCustomer().getCustomerId().equals(customerId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only pay for your own service request");
        }
        if (request.getStatus() != RequestStatus.COMPLETED && request.getStatus() != RequestStatus.PAID) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Payment is available after the service is completed");
        }

        Payment payment = paymentRepository.findByServiceRequestRequestId(requestId).orElseGet(() -> {
            Payment newPayment = new Payment();
            newPayment.setServiceRequest(request);
            newPayment.setAmount(priceFor(request.getServiceCategory()));
            newPayment.setPaymentStatus("PENDING");
            newPayment.setPaymentDate(LocalDateTime.now());
            return newPayment;
        });

        if (!"PAID".equalsIgnoreCase(payment.getPaymentStatus())) {
            payment.setPaymentStatus("PAID");
            payment.setPaymentDate(LocalDateTime.now());
            request.setStatus(RequestStatus.PAID);
            serviceRequestRepository.save(request);
        }
        return paymentRepository.save(payment);
    }

    private double priceFor(String category) {
        return switch (category == null ? "" : category.trim().toLowerCase()) {
            case "plumbing" -> 299.00;
            case "electrical" -> 349.00;
            case "ac repair" -> 499.00;
            case "cleaning" -> 399.00;
            case "painting" -> 999.00;
            case "carpentry" -> 349.00;
            default -> 499.00;
        };
    }

    @Transactional
    public Payment updatePaymentStatus(
            Long paymentId,
            String paymentStatus) {

        Payment payment =
                paymentRepository.findById(paymentId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Payment not found"
                                ));

        String normalizedStatus = paymentStatus == null ? "" : paymentStatus.trim().toUpperCase();
        if (!List.of("PENDING", "PAID", "FAILED").contains(normalizedStatus)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Payment status must be PENDING, PAID, or FAILED");
        payment.setPaymentStatus(normalizedStatus);

        if ("PAID".equals(normalizedStatus)) {
            payment.setPaymentDate(LocalDateTime.now());
            payment.getServiceRequest().setStatus(RequestStatus.PAID);
            serviceRequestRepository.save(payment.getServiceRequest());
        }

        return paymentRepository.save(payment);
    }

    public Payment getPaymentByRequestId(
            Long requestId, Long customerId, String role) {

        Payment payment=paymentRepository
                .findByServiceRequestRequestId(requestId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Payment not found for this request"
                        ));
        if("CUSTOMER".equals(role) && !payment.getServiceRequest().getCustomer().getCustomerId().equals(customerId)) throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You can only view your own payments");
        return payment;
    }
    public List<Payment> getCustomerPaymentHistory(
            Long customerId) {

        return paymentRepository
                .findByServiceRequestCustomerCustomerIdOrderByPaymentDateDesc(
                        customerId
                );
    }
}
