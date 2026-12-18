package com.homeease.homeease.controller;

import com.homeease.homeease.dto.NotificationResponseDTO;
import com.homeease.homeease.entity.Notification;
import com.homeease.homeease.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(
            NotificationService notificationService) {

        this.notificationService = notificationService;
    }

    @PostMapping
    public ResponseEntity<NotificationResponseDTO> createNotification(
            @RequestParam Long userId,
            @RequestParam String userType,
            @RequestParam String message) {

        Notification notification =
                notificationService.createNotification(
                        userId,
                        userType,
                        message
                );

        return ResponseEntity.ok(
                convertToResponseDTO(notification)
        );
    }

    @GetMapping
    public ResponseEntity<List<NotificationResponseDTO>> getNotifications(
            @RequestParam Long userId,
            @RequestParam String userType,
            @AuthenticationPrincipal Jwt jwt) {

        String role=jwt.getClaimAsString("role");
        if(!"ADMIN".equals(role) && (!userId(jwt).equals(userId) || !role.equalsIgnoreCase(userType))) throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You can only view your own notifications");

        List<NotificationResponseDTO> response =
                notificationService
                        .getNotifications(userId, userType)
                        .stream()
                        .map(this::convertToResponseDTO)
                        .toList();

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{notificationId}/read")
    public ResponseEntity<NotificationResponseDTO> markAsRead(
            @PathVariable Long notificationId, @AuthenticationPrincipal Jwt jwt) {

        Notification notification =
                notificationService.markAsRead(
                        notificationId, userId(jwt), jwt.getClaimAsString("role")
                );

        return ResponseEntity.ok(
                convertToResponseDTO(notification)
        );
    }

    private NotificationResponseDTO convertToResponseDTO(
            Notification notification) {

        NotificationResponseDTO response =
                new NotificationResponseDTO();

        response.setNotificationId(
                notification.getNotificationId()
        );

        response.setUserId(
                notification.getUserId()
        );

        response.setUserType(
                notification.getUserType()
        );

        response.setMessage(
                notification.getMessage()
        );

        response.setRead(
                notification.isRead()
        );

        response.setCreatedAt(
                notification.getCreatedAt()
        );

        return response;
    }

    private Long userId(Jwt jwt) { return ((Number)jwt.getClaim("userId")).longValue(); }
}
