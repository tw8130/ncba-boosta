package com.ncba.boosta.anchor.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor

public class AnchorResponseDto {
    UUID id;
    String displayId, anchorName,
            anchorCode, registrationNumber,
            corporateEmail, contactPersonName,
            contactPhoneNumber, contactPersonEmail,
            financialYear, scoringBatchReference, anchorStatus;
    BigDecimal totalPortfolioLimit, availablePortfolioLimit;
    Boolean isActive;
}
