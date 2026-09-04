package com.ncba.boosta.notification.service;

import com.ncba.boosta.notification.dto.NotificationRequest;
import com.ncba.boosta.notification.dto.NotificationResponse;

import java.util.List;
import java.util.UUID;

public interface NotificationService {
    NotificationResponse create(NotificationRequest request);
    List<NotificationResponse> getByCustomerId(UUID customerId);
}
