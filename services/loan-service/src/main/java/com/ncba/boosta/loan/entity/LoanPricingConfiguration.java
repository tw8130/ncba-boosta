package com.ncba.boosta.loan.entity;
import jakarta.persistence.*;
import lombok.*;
import java.math.*;
import java.time.*;
import java.util.*;
@Entity
@Table(name="loan_pricing_configurations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor public class LoanPricingConfiguration
{
    @Id
    @GeneratedValue
            (strategy=GenerationType.UUID)UUID id;

    @Column(nullable=false,unique=true)
    String pricingCode;
    BigDecimal facilityFeeRate,baseRate,
            exciseDutyRate,marginRate,
            penaltyInterestRate,interestRate;

    @Column(nullable=false)
    Boolean active=true;

    @Column(nullable=false)
    LocalDate effectiveFrom;
}
