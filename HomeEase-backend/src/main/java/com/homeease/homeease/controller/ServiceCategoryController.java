package com.homeease.homeease.controller;

import com.homeease.homeease.dto.ServiceCategoryRequestDTO;
import com.homeease.homeease.dto.ServiceCategoryResponseDTO;
import com.homeease.homeease.service.ServiceCategoryService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/service-categories")
public class ServiceCategoryController {

    private final ServiceCategoryService serviceCategoryService;

    public ServiceCategoryController(
            ServiceCategoryService serviceCategoryService) {

        this.serviceCategoryService =
                serviceCategoryService;
    }

    // =========================
    // CREATE CATEGORY
    // =========================

    @PostMapping
    public ResponseEntity<ServiceCategoryResponseDTO> createCategory(
            @Valid @RequestBody ServiceCategoryRequestDTO request) {

        ServiceCategoryResponseDTO response =
                serviceCategoryService.createCategory(request);

        return ResponseEntity.ok(response);
    }

    // =========================
    // GET ALL CATEGORIES
    // =========================

    @GetMapping
    public ResponseEntity<List<ServiceCategoryResponseDTO>>
    getAllCategories() {

        return ResponseEntity.ok(
                serviceCategoryService.getAllCategories()
        );
    }

    // =========================
    // UPDATE CATEGORY
    // =========================

    @PutMapping("/{categoryId}")
    public ResponseEntity<ServiceCategoryResponseDTO> updateCategory(
            @PathVariable Long categoryId,
            @Valid @RequestBody ServiceCategoryRequestDTO request) {

        ServiceCategoryResponseDTO response =
                serviceCategoryService.updateCategory(
                        categoryId,
                        request
                );

        return ResponseEntity.ok(response);
    }

    // =========================
    // DELETE CATEGORY
    // =========================

    @DeleteMapping("/{categoryId}")
    public ResponseEntity<Void> deleteCategory(
            @PathVariable Long categoryId) {

        serviceCategoryService.deleteCategory(categoryId);

        return ResponseEntity.noContent().build();
    }

    // =========================
    // ACTIVATE / DEACTIVATE
    // =========================

    @PutMapping("/{categoryId}/status")
    public ResponseEntity<ServiceCategoryResponseDTO>
    updateCategoryStatus(
            @PathVariable Long categoryId,
            @RequestParam boolean active) {

        ServiceCategoryResponseDTO response =
                serviceCategoryService.updateCategoryStatus(
                        categoryId,
                        active
                );

        return ResponseEntity.ok(response);
    }
}