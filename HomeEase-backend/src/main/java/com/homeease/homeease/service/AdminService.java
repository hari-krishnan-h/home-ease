package com.homeease.homeease.service;

import com.homeease.homeease.dto.AdminRequestDTO;
import com.homeease.homeease.dto.AdminResponseDTO;
import com.homeease.homeease.entity.Admin;
import com.homeease.homeease.repository.AdminRepository;
import com.homeease.homeease.dto.AdminLoginRequestDTO;
import com.homeease.homeease.security.JwtService;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AdminService(AdminRepository adminRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AdminResponseDTO createAdmin(AdminRequestDTO request) {

        String email = request.getEmail().trim().toLowerCase();
        if (adminRepository.findByEmail(email).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Admin email already exists");
        }

        Admin admin = new Admin();

        admin.setName(request.getName());
        admin.setEmail(email);
        admin.setPassword(passwordEncoder.encode(request.getPassword()));

        Admin savedAdmin = adminRepository.save(admin);

        AdminResponseDTO response=convertToResponseDTO(savedAdmin);
        response.setToken(jwtService.generateToken(savedAdmin.getEmail(), "ADMIN", savedAdmin.getAdminId(), null));
        return response;
    }

    public AdminResponseDTO loginAdmin(AdminLoginRequestDTO request) {
        Admin admin=adminRepository.findByEmail(request.getEmail().trim().toLowerCase())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));
        if(!passwordEncoder.matches(request.getPassword(),admin.getPassword())) throw new BadCredentialsException("Invalid email or password");
        AdminResponseDTO response=convertToResponseDTO(admin);
        response.setToken(jwtService.generateToken(admin.getEmail(), "ADMIN", admin.getAdminId(), null));
        return response;
    }

    public AdminResponseDTO getAdminById(Long adminId) {

        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() ->
                        new RuntimeException("Admin not found"));

        return convertToResponseDTO(admin);
    }

    private AdminResponseDTO convertToResponseDTO(Admin admin) {

        AdminResponseDTO response = new AdminResponseDTO();

        response.setAdminId(admin.getAdminId());
        response.setName(admin.getName());
        response.setEmail(admin.getEmail());

        return response;
    }
}
