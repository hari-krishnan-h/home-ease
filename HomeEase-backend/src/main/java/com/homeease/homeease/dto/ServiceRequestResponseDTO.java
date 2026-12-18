package com.homeease.homeease.dto;

import com.homeease.homeease.entity.RequestStatus;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
public class ServiceRequestResponseDTO {

    private Long requestId;
    private String serviceCategory;
    private String description;
    private String address;
    private RequestStatus status;
    private LocalDate preferredDate;
    private LocalTime preferredTime;
    private String imagePath;
}