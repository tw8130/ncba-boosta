package com.ncba.boosta.notification.dto;

import java.util.UUID;

public record NotificationRequest(UUID customerId, String channel, String message) {
}
