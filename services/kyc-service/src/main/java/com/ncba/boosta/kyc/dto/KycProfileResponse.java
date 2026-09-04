package com.ncba.boosta.kyc.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record KycProfileResponse(UUID id, UUID customerId, String status, LocalDateTime createdAt) {
}
