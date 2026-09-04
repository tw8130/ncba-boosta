package com.ncba.boosta.repayment.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record RepaymentResponse(
        UUID id,
        UUID loanId,
        UUID customerId,
        BigDecimal amount,
        String paymentMode,
        String status,
        LocalDateTime paidAt)
{
}
