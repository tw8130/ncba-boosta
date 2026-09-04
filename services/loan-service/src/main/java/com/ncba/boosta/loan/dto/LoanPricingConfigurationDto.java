package com.ncba.boosta.loan.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.*;
import java.time.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class LoanPricingConfigurationDto

{
    @NotBlank String pricingCode;

    @NotNull BigDecimal
            facilityFeeRate,baseRate,
            exciseDutyRate,marginRate,
            penaltyInterestRate,interestRate;

    @NotNull Boolean active;
    @NotNull LocalDate effectiveFrom;}
