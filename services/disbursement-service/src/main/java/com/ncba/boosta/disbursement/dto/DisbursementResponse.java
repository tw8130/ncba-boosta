package com.ncba.boosta.disbursement.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record DisbursementResponse(
        UUID id,
        UUID loanId,
        UUID anchorId,
        BigDecimal amount,
        String currency,
        String manufacturerAccountNumber,
        String status,
        String t24Reference,
        LocalDateTime createdAt)
{
}
