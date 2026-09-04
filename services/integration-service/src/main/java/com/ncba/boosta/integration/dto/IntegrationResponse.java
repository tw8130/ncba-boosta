package com.ncba.boosta.integration.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record IntegrationResponse(
        UUID id,
        String provider,
        String operation,
        String status,
        String payload,
        LocalDateTime createdAt)
{
}
