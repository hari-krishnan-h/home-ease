package com.homeease.homeease.service;

import com.homeease.homeease.entity.Notification;
import com.homeease.homeease.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(
            NotificationRepository notificationRepository) {

        this.notificationRepository = notificationRepository;
    }

    public Notification createNotification(
            Long userId,
            String userType,
            String message) {

        Notification notification = new Notification();

        notification.setUserId(userId);
        notification.setUserType(userType);
        notification.setMessage(message);
        notification.setRead(false);
        notification.setCreatedAt(LocalDateTime.now());

        return notificationRepository.save(notification);
    }

    public List<Notification> getNotifications(
            Long userId,
            String userType) {

        return notificationRepository
                .findByUserIdAndUserType(userId, userType);
    }

    public Notification markAsRead(Long notificationId, Long userId, String userType) {

        Notification notification =
                notificationRepository.findById(notificationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Notification not found"
                                ));

        if (!notification.getUserId().equals(userId) || !notification.getUserType().equalsIgnoreCase(userType)) throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You can only update your own notifications");

        notification.setRead(true);

        return notificationRepository.save(notification);
    }
}
