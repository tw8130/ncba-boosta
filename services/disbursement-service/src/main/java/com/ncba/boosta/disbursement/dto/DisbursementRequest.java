package com.ncba.boosta.disbursement.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.util.UUID;

public record DisbursementRequest(
        @NotNull UUID loanId,
        @NotNull UUID anchorId,
        @NotNull @Positive BigDecimal amount,
        String currency,
        @NotBlank String manufacturerAccountNumber)
{
}
