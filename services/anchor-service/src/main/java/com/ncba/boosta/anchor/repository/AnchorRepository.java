package com.ncba.boosta.anchor.repository;

import com.ncba.boosta.anchor.entity.Anchor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface AnchorRepository extends JpaRepository<Anchor, UUID> {
    Optional<Anchor> findByAnchorCode(String code);

    boolean existsByAnchorCode(String code);

    boolean existsByRegistrationNumber(String v);

    boolean existsByCorporateEmail(String v);

        @Modifying
        @Query("update Anchor a set a.availablePortfolioLimit = a.availablePortfolioLimit - :amount "
                + "where a.id = :anchorId and a.availablePortfolioLimit >= :amount "
                + "and a.anchorStatus = com.ncba.boosta.anchor.entity.AnchorStatus.ACTIVE")
        int consumeAvailableLimit(@Param("anchorId") UUID anchorId, @Param("amount") java.math.BigDecimal amount);

        @Modifying
        @Query("update Anchor a set a.availablePortfolioLimit = a.availablePortfolioLimit + :amount "
            + "where a.id = :anchorId")
        int releaseAvailableLimit(@Param("anchorId") UUID anchorId, @Param("amount") java.math.BigDecimal amount);
}
