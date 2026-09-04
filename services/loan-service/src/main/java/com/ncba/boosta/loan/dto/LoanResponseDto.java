package com.ncba.boosta.loan.dto;
import lombok.*;
import java.math.*;
import java.time.*;
import java.util.*;
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor

public class LoanResponseDto
{
    UUID id;
    String loanNumber;
    UUID customerId,anchorId;
    String anchorCode;
    String pricingCode,loanStatus;
    BigDecimal facilityFeeAmount,
            exciseDutyAmount,upfrontChargesAmount,
            netDisbursementAmount,interestAmount,
            repayAmount,repaidAmount,balanceAmount,
            overdueAmount;
    Integer durationDays;
    LocalDate dueDate,fundedDate;
    LocalDateTime fundedAt,updatedAt;
    String updatedBy;
}
