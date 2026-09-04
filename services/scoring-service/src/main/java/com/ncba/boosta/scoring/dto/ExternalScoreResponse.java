package com.ncba.boosta.scoring.dto;

import java.math.BigDecimal;

public record ExternalScoreResponse
(BigDecimal approvedLimit, 
    BigDecimal availableLimit,
    String currency, 
    String status) {
}