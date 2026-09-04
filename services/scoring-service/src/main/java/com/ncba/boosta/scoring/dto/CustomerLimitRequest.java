package com.ncba.boosta.scoring.dto;

import java.time.LocalDate;
import java.util.Map;
import java.util.UUID;

public record CustomerLimitRequest
(
	UUID customerId, 
	UUID anchorId,
	LocalDate dataFrom, 
	LocalDate dataTo,
	Map<String, Object> scoringData) {
}
