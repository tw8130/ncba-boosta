package com.ncba.boosta.scoring.service;

import com.ncba.boosta.scoring.dto.CustomerLimitRequest;
import com.ncba.boosta.scoring.dto.CustomerLimitResponse;
import com.ncba.boosta.scoring.dto.ManualCustomerLimitRequest;
import java.math.BigDecimal;

import java.util.List;
import java.util.UUID;

public interface ScoringService {
    CustomerLimitResponse evaluate(CustomerLimitRequest request);
    CustomerLimitResponse getLimit(UUID customerId);
    List<CustomerLimitResponse> getAllLimits();

    CustomerLimitResponse setManualLimit(ManualCustomerLimitRequest request);

    void consumeLimit(UUID customerId, BigDecimal amount);

    void releaseLimit(UUID customerId, BigDecimal amount);
}
