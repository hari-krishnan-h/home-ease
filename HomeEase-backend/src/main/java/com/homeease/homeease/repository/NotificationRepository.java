package com.homeease.homeease.repository;

import com.homeease.homeease.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    List<Notification> findByUserIdAndUserType(
            Long userId,
            String userType
    );
}