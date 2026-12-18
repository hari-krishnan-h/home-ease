package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
public class CustomerResponseDTO {

    private Long customerId;
    private String name;
    private String email;
    private String phone;
    private String address;
    private String token;
}