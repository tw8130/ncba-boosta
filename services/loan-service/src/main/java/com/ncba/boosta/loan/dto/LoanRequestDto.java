package com.ncba.boosta.loan.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.*;
import java.util.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class LoanRequestDto
{
@NotNull UUID customerId;
@NotBlank String baseNumber;
@NotNull 
@Positive BigDecimal principalTaken;
@NotNull 
@Positive Integer durationDays;
}
