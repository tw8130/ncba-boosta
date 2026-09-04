package com.ncba.boosta.anchor.dto;

import com.ncba.boosta.anchor.entity.AnchorStatus;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class AnchorRequestDto {
    @NotBlank
    String anchorName;
    @NotBlank
    String anchorCode;
    @NotBlank
    String registrationNumber;
    @NotBlank
    @Email
    String corporateEmail;
    @NotBlank
    String contactPersonName;
    @NotBlank
    String contactPhoneNumber;
    @NotBlank
    @Email
    String contactPersonEmail;
    @NotNull
    @DecimalMin("0.00")
    BigDecimal totalPortfolioLimit;
    @NotBlank
    String financialYear;
    String scoringBatchReference;
    @NotNull
    AnchorStatus anchorStatus;
    Boolean isActive = true;
}
