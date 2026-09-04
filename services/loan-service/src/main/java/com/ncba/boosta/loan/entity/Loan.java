package com.ncba.boosta.loan.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.*;
import java.time.*;
import java.util.*;

@Entity
@Table(name="loans")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Loan
{
    @Id
    @GeneratedValue(strategy=GenerationType.UUID)
    UUID id;

    @Column(nullable=false,unique=true)
    String loanNumber;

    @Column(nullable=false)
    UUID customerId;
    @Column(nullable=false)
    UUID anchorId;
    @Column(name="anchor_code", nullable=false)
    String anchorCode;

    String pricingCode;
    Integer loanCount,durationDays;
    BigDecimal facilityFeeRate,baseRate,
            exciseDutyRate,marginRate,
            penaltyInterestRate,facilityFeeAmount,
            exciseDutyAmount,upfrontChargesAmount,
            netDisbursementAmount;

    @Column(name="principle_taken", nullable=false)
    BigDecimal principalTaken;

        BigDecimal interestRate,interestAsToday,repayAmount,
            repaidAmount,balanceAmount,overdueAmount;

    LocalDate fundedDate,dueDate;

    LocalDateTime fundedAt;

    LocalDateTime updatedAt;
    @Column(nullable=false)
    String updatedBy;

    @PrePersist
    void createTimestamp() {
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
        if (updatedBy == null || updatedBy.isBlank()) {
            updatedBy = "SYSTEM";
        }
        if (repaidAmount == null) {
            repaidAmount = BigDecimal.ZERO;
        }
        if (balanceAmount == null && repayAmount != null) {
            balanceAmount = repayAmount.subtract(repaidAmount);
        }
    }

    @PreUpdate
    void updateTimestamp() {
        updatedAt = LocalDateTime.now();
    }

    @Enumerated(EnumType.STRING)

    @Column(nullable=false)
    LoanStatus loanStatus;
}
