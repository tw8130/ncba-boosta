package com.ncba.boosta.notification.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record NotificationResponse(
        UUID id,
        UUID customerId,
        String channel,
        String message,
        String status,
        LocalDateTime createdAt)
{
}
