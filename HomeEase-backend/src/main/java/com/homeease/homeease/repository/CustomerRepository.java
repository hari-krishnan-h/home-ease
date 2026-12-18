package com.homeease.homeease.repository;

import java.util.Optional;
import com.homeease.homeease.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Optional<Customer> findByEmail(String email);
}