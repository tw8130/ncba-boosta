package com.ncba.boosta.loan.repository;

import com.ncba.boosta.loan.entity.LoanPricingConfiguration;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

public interface LoanPricingConfigurationRepository extends JpaRepository<LoanPricingConfiguration, UUID> {
    Optional<LoanPricingConfiguration> findByPricingCode(String code);

    Optional<LoanPricingConfiguration> findFirstByActiveTrueAndEffectiveFromLessThanEqualOrderByEffectiveFromDesc(LocalDate d);
}
