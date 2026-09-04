package com.ncba.boosta.kyc.dto;

import java.util.UUID;

public record KycProfileRequest(UUID customerId, String status) {
}
