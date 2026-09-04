package com.ncba.boosta.repayment.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record RepaymentRequest(
        UUID loanId,
        UUID customerId,
        BigDecimal amount,
        String paymentMode)
{
}
