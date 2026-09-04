package com.ncba.boosta.kyc.service;

import com.ncba.boosta.kyc.dto.KycProfileRequest;
import com.ncba.boosta.kyc.dto.KycProfileResponse;

import java.util.UUID;

public interface KycService {
    KycProfileResponse create(KycProfileRequest request);
    KycProfileResponse getByCustomerId(UUID customerId);
}
