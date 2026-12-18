package com.homeease.homeease.config;

import com.homeease.homeease.entity.ServiceCategory;
import com.homeease.homeease.repository.ServiceCategoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class DemoCategoryBootstrap implements CommandLineRunner {
    private final ServiceCategoryRepository repository;

    public DemoCategoryBootstrap(ServiceCategoryRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        Map<String, String> defaults = Map.of(
                "Plumbing", "Leaks, taps and pipe repairs",
                "Electrical", "Lighting, wiring and safe repairs",
                "AC repair", "Air conditioner service and repair",
                "Cleaning", "Home cleaning services",
                "Painting", "Interior painting and touch-ups",
                "Carpentry", "Furniture and woodwork"
        );
        defaults.forEach((name, description) -> repository.findByName(name).orElseGet(() -> {
            ServiceCategory category = new ServiceCategory();
            category.setName(name);
            category.setDescription(description);
            category.setActive(true);
            return repository.save(category);
        }));
    }
}
