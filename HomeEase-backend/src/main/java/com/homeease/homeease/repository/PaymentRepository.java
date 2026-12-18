package com.homeease.homeease.repository;

import com.homeease.homeease.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    Optional<Payment> findByServiceRequestRequestId(Long requestId);
    List<Payment> findByServiceRequestCustomerCustomerIdOrderByPaymentDateDesc(
            Long customerId
    );
}