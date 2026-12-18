package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TechnicianResponseDTO {

    private Long technicianId;
    private String name;
    private String email;
    private String phone;
    private String serviceCategory;
    private String address;
    private boolean verified;
    private String token;
}