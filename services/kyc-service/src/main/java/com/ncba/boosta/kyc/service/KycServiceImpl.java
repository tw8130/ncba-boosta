package com.ncba.boosta.kyc.service;

import com.ncba.boosta.kyc.dto.KycProfileRequest;
import com.ncba.boosta.kyc.dto.KycProfileResponse;
import com.ncba.boosta.kyc.entity.KycProfile;
import com.ncba.boosta.kyc.repository.KycProfileRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class KycServiceImpl implements KycService {
    private final KycProfileRepository repository;

    @Override
    public KycProfileResponse create(KycProfileRequest request) {
        KycProfile profile = KycProfile.builder().customerId(request.customerId())
                .status(request.status() == null ? "PENDING" : request.status()).build();
        return map(repository.save(profile));
    }

    @Override
    public KycProfileResponse getByCustomerId(UUID customerId) {
        return repository.findByCustomerId(customerId).map(this::map)
                .orElseThrow(() -> new EntityNotFoundException("KYC profile not found"));
    }

    private KycProfileResponse map(KycProfile profile) {
        return new KycProfileResponse(profile.getId(), profile.getCustomerId(), profile.getStatus(), profile.getCreatedAt());
    }
}
