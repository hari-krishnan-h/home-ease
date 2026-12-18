package com.homeease.homeease.controller;

import com.homeease.homeease.dto.CustomerRequestDTO;
import com.homeease.homeease.dto.CustomerResponseDTO;
import com.homeease.homeease.service.CustomerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.homeease.homeease.dto.CustomerLoginRequestDTO;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @PostMapping
    public ResponseEntity<CustomerResponseDTO> createCustomer(
            @Valid @RequestBody CustomerRequestDTO request) {

        CustomerResponseDTO response = customerService.createCustomer(request);

        return ResponseEntity.ok(response);
    }
    @PostMapping("/login")
    public ResponseEntity<CustomerResponseDTO> loginCustomer(
            @Valid @RequestBody CustomerLoginRequestDTO request) {

        CustomerResponseDTO response = customerService.loginCustomer(request);

        return ResponseEntity.ok(response);
    }
    @GetMapping("/profile")
    public ResponseEntity<String> getProfile() {
        return ResponseEntity.ok("Customer profile accessed successfully");
    }
}
