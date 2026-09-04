package com.ncba.boosta.kyc.repository;

import com.ncba.boosta.kyc.entity.KycProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface KycProfileRepository extends JpaRepository<KycProfile, UUID> {
	Optional<KycProfile> findByCustomerId(UUID customerId);
}
