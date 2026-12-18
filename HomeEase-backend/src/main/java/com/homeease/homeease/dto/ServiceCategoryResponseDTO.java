package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ServiceCategoryResponseDTO {

    private Long categoryId;

    private String name;

    private String description;

    private boolean active;
}