package com.homeease.homeease.service;

import com.homeease.homeease.dto.ServiceCategoryRequestDTO;
import com.homeease.homeease.dto.ServiceCategoryResponseDTO;
import com.homeease.homeease.entity.ServiceCategory;
import com.homeease.homeease.repository.ServiceCategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceCategoryService {

    private final ServiceCategoryRepository serviceCategoryRepository;

    public ServiceCategoryService(
            ServiceCategoryRepository serviceCategoryRepository) {

        this.serviceCategoryRepository =
                serviceCategoryRepository;
    }

    // =========================
    // CREATE CATEGORY
    // =========================

    public ServiceCategoryResponseDTO createCategory(
            ServiceCategoryRequestDTO request) {

        if (serviceCategoryRepository
                .findByName(request.getName())
                .isPresent()) {

            throw new RuntimeException(
                    "Service category already exists"
            );
        }

        ServiceCategory category =
                new ServiceCategory();

        category.setName(request.getName());
        category.setDescription(
                request.getDescription()
        );
        category.setActive(true);

        ServiceCategory savedCategory =
                serviceCategoryRepository.save(category);

        return convertToResponseDTO(savedCategory);
    }

    // =========================
    // GET ALL CATEGORIES
    // =========================

    public List<ServiceCategoryResponseDTO>
    getAllCategories() {

        return serviceCategoryRepository
                .findAll()
                .stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    // =========================
    // UPDATE CATEGORY
    // =========================

    public ServiceCategoryResponseDTO updateCategory(
            Long categoryId,
            ServiceCategoryRequestDTO request) {

        ServiceCategory category =
                serviceCategoryRepository.findById(categoryId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service category not found"
                                ));

        category.setName(request.getName());
        category.setDescription(
                request.getDescription()
        );

        ServiceCategory updatedCategory =
                serviceCategoryRepository.save(category);

        return convertToResponseDTO(updatedCategory);
    }

    // =========================
    // DELETE CATEGORY
    // =========================

    public void deleteCategory(Long categoryId) {

        ServiceCategory category =
                serviceCategoryRepository.findById(categoryId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service category not found"
                                ));

        serviceCategoryRepository.delete(category);
    }

    // =========================
    // ACTIVATE / DEACTIVATE
    // =========================

    public ServiceCategoryResponseDTO updateCategoryStatus(
            Long categoryId,
            boolean active) {

        ServiceCategory category =
                serviceCategoryRepository.findById(categoryId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service category not found"
                                ));

        category.setActive(active);

        ServiceCategory updatedCategory =
                serviceCategoryRepository.save(category);

        return convertToResponseDTO(updatedCategory);
    }

    // =========================
    // CONVERT TO RESPONSE DTO
    // =========================

    private ServiceCategoryResponseDTO convertToResponseDTO(
            ServiceCategory category) {

        ServiceCategoryResponseDTO response =
                new ServiceCategoryResponseDTO();

        response.setCategoryId(
                category.getCategoryId()
        );

        response.setName(
                category.getName()
        );

        response.setDescription(
                category.getDescription()
        );

        response.setActive(
                category.isActive()
        );

        return response;
    }
}