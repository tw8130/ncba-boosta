package com.ncba.boosta.scoring.service;

import com.ncba.boosta.scoring.client.ExternalScoringClient;
import com.ncba.boosta.scoring.dto.CustomerLimitRequest;
import com.ncba.boosta.scoring.dto.CustomerLimitResponse;
import com.ncba.boosta.scoring.dto.ManualCustomerLimitRequest;
import com.ncba.boosta.scoring.entity.CustomerLimit;
import com.ncba.boosta.scoring.repository.CustomerLimitRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.time.temporal.ChronoUnit;
import java.util.UUID;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ScoringServiceImpl implements ScoringService {
    private final CustomerLimitRepository repository;
    private final ExternalScoringClient scoringClient;

    @Override
    public CustomerLimitResponse evaluate(CustomerLimitRequest request) {
        if (request.customerId() == null || request.anchorId() == null) {
            throw new IllegalArgumentException("Customer and anchor are required for scoring");
        }
        if (request.dataFrom() == null || request.dataTo() == null || request.dataFrom().isAfter(request.dataTo())
                || ChronoUnit.DAYS.between(request.dataFrom(), request.dataTo()) > 366) {
            throw new IllegalArgumentException("Scoring data must cover no more than one year");
        }
        var score = scoringClient.score(request);
        CustomerLimit limit = CustomerLimit.builder()
                .customerId(request.customerId())
                .approvedLimit(score.approvedLimit())
                .availableLimit(score.availableLimit())
                .currency(score.currency())
                .status(score.status())
                .build();
        return map(repository.save(limit));
    }

    @Override
    public CustomerLimitResponse getLimit(UUID customerId) {
        return repository.findByCustomerId(customerId).map(this::map)
                .orElseThrow(() -> new EntityNotFoundException("Customer limit not found"));
    }

    @Override
    public List<CustomerLimitResponse> getAllLimits() {
        return repository.findAll().stream().map(this::map).toList();
    }

    @Override
    @Transactional
    public CustomerLimitResponse setManualLimit(ManualCustomerLimitRequest request) {
        CustomerLimit limit = repository.findByCustomerId(request.customerId())
                .orElseGet(CustomerLimit::new);
        limit.setCustomerId(request.customerId());
        limit.setApprovedLimit(request.approvedLimit());
        limit.setAvailableLimit(request.approvedLimit());
        limit.setCurrency(request.currency() == null ? "KES" : request.currency());
        limit.setStatus("APPROVED");
        if (limit.getCreatedAt() == null) {
            limit.setCreatedAt(java.time.LocalDateTime.now());
        }
        return map(repository.save(limit));
    }

    @Override
    @Transactional
    public void consumeLimit(UUID customerId, java.math.BigDecimal amount) {
        if (repository.consumeAvailableLimit(customerId, amount) == 0) {
            throw new IllegalStateException("Customer does not have enough available limit");
        }
    }

    @Override
    @Transactional
    public void releaseLimit(UUID customerId, java.math.BigDecimal amount) {
        if (repository.releaseAvailableLimit(customerId, amount) == 0) {
            throw new EntityNotFoundException("Customer limit not found");
        }
    }

    private CustomerLimitResponse map(CustomerLimit limit) {
        return new CustomerLimitResponse(limit.getId(), limit.getCustomerId(), limit.getApprovedLimit(),
                limit.getAvailableLimit(), limit.getCurrency(), limit.getStatus());
    }
}
