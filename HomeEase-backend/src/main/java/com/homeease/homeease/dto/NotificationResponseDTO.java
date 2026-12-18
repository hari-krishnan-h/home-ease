package com.homeease.homeease.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class NotificationResponseDTO {

    private Long notificationId;
    private Long userId;
    private String userType;
    private String message;
    private boolean read;
    private LocalDateTime createdAt;
}