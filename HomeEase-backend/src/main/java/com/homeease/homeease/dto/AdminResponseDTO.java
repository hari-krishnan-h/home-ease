package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminResponseDTO {

    private Long adminId;

    private String name;

    private String email;
    private String token;
}
