package com.ncba.boosta.scoring.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record CustomerLimitResponse(
    UUID id, 
    UUID customerId,
     BigDecimal approvedLimit,
     BigDecimal availableLimit, 
     String currency, 
     String status
    ) {

    }
