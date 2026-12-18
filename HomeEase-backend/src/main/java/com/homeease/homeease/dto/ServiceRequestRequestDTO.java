package com.homeease.homeease.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.FutureOrPresent;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
public class ServiceRequestRequestDTO {

    @NotNull
    private Long customerId;

    @NotBlank @Size(max = 80)
    private String serviceCategory;

    @NotBlank @Size(max = 1000)
    private String description;

    @NotBlank @Size(max = 400)
    private String address;

    @NotNull @FutureOrPresent
    private LocalDate preferredDate;

    @NotNull
    private LocalTime preferredTime;
}
