package com.homeease.homeease.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TechnicianRequestDTO {

    @NotBlank @Size(max = 120)
    private String name;

    @NotBlank @Size(max = 190)
    @Email
    private String email;

    @NotBlank @Pattern(regexp = "[0-9]{10}")
    private String phone;

    @NotBlank @Size(min = 8, max = 100)
    private String password;

    @NotBlank @Size(max = 80)
    private String serviceCategory;

    @Size(max = 500)
    private String address;
}
