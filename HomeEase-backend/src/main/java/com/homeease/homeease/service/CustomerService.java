package com.homeease.homeease.service;

import com.homeease.homeease.dto.CustomerRequestDTO;
import com.homeease.homeease.dto.CustomerResponseDTO;
import com.homeease.homeease.entity.Customer;
import com.homeease.homeease.repository.CustomerRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.homeease.homeease.dto.CustomerLoginRequestDTO;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import com.homeease.homeease.security.JwtService;

@Service
public class CustomerService {
    private final PasswordEncoder passwordEncoder;

    private final CustomerRepository customerRepository;

    private final JwtService jwtService;

    public CustomerService(CustomerRepository customerRepository,
                           PasswordEncoder passwordEncoder,
                           JwtService jwtService) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public CustomerResponseDTO createCustomer(CustomerRequestDTO request) {

        String email=request.getEmail().trim().toLowerCase();
        if(customerRepository.findByEmail(email).isPresent()) throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists");

        Customer customer = new Customer();

        customer.setName(request.getName());
        customer.setEmail(email);
        customer.setPhone(request.getPhone());
        customer.setPassword(passwordEncoder.encode(request.getPassword()));
        customer.setAddress(request.getAddress());

        Customer savedCustomer = customerRepository.save(customer);

        CustomerResponseDTO response = new CustomerResponseDTO();

        response.setCustomerId(savedCustomer.getCustomerId());
        response.setName(savedCustomer.getName());
        response.setEmail(savedCustomer.getEmail());
        response.setPhone(savedCustomer.getPhone());
        response.setAddress(savedCustomer.getAddress());
        response.setToken(jwtService.generateToken(savedCustomer.getEmail(), "CUSTOMER", savedCustomer.getCustomerId(), null));

        return response;
    }
    public CustomerResponseDTO loginCustomer(CustomerLoginRequestDTO request) {

        Customer customer = customerRepository.findByEmail(request.getEmail().trim().toLowerCase())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), customer.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }
        String token = jwtService.generateToken(customer.getEmail(), "CUSTOMER", customer.getCustomerId(), null);

        CustomerResponseDTO response = new CustomerResponseDTO();

        response.setCustomerId(customer.getCustomerId());
        response.setName(customer.getName());
        response.setEmail(customer.getEmail());
        response.setPhone(customer.getPhone());
        response.setAddress(customer.getAddress());
        response.setToken(token);

        return response;
    }
}
