package com.ncba.boosta.loan.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.UUID;

public record LoanRepaymentRequest(
        @NotNull UUID customerId,
        @NotNull @DecimalMin("0.01") BigDecimal amount) {
}