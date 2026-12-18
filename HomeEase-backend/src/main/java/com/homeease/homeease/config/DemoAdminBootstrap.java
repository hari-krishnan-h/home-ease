package com.homeease.homeease.config;

import com.homeease.homeease.entity.Admin;
import com.homeease.homeease.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DemoAdminBootstrap implements CommandLineRunner {
    private final AdminRepository repository;
    private final PasswordEncoder passwordEncoder;
    @Value("${homeease.admin.name}") private String name;
    @Value("${homeease.admin.email}") private String email;
    @Value("${homeease.admin.password}") private String password;

    public DemoAdminBootstrap(AdminRepository repository, PasswordEncoder passwordEncoder) {
        this.repository=repository;
        this.passwordEncoder=passwordEncoder;
    }

    @Override
    public void run(String... args) {
        String normalizedEmail = email.trim().toLowerCase();
        if (repository.findByEmail(normalizedEmail).isPresent()) return;
        Admin admin=new Admin();
        admin.setName(name);
        admin.setEmail(normalizedEmail);
        admin.setPassword(passwordEncoder.encode(password));
        repository.save(admin);
    }
}
