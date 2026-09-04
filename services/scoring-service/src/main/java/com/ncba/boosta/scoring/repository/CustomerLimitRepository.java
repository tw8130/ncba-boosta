package com.ncba.boosta.scoring.repository;

import com.ncba.boosta.scoring.entity.CustomerLimit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface CustomerLimitRepository extends JpaRepository<CustomerLimit, UUID> {
	Optional<CustomerLimit> findByCustomerId(UUID customerId);

	@Modifying
	@Query("update CustomerLimit c set c.availableLimit = c.availableLimit - :amount "
			+ "where c.customerId = :customerId and c.availableLimit >= :amount and c.status = 'APPROVED'")
	int consumeAvailableLimit(@Param("customerId") UUID customerId, @Param("amount") java.math.BigDecimal amount);

	@Modifying
	@Query("update CustomerLimit c set c.availableLimit = c.availableLimit + :amount "
			+ "where c.customerId = :customerId")
	int releaseAvailableLimit(@Param("customerId") UUID customerId, @Param("amount") java.math.BigDecimal amount);
}
