package com.ncba.boosta.scoring.controller;

import com.ncba.boosta.scoring.dto.CustomerLimitRequest;
import com.ncba.boosta.scoring.dto.CustomerLimitResponse;
import com.ncba.boosta.scoring.dto.ManualCustomerLimitRequest;
import com.ncba.boosta.scoring.service.ScoringService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.math.BigDecimal;

@RestController
@RequestMapping("/api/scoring")
@RequiredArgsConstructor
public class ScoringController {
    private final ScoringService service;

    @PostMapping("/evaluate")
    @ResponseStatus(HttpStatus.CREATED)
    public CustomerLimitResponse evaluate(@RequestBody CustomerLimitRequest request) {
        return service.evaluate(request);
    }

    @GetMapping("/limits/customer/{customerId}")
    public CustomerLimitResponse getLimit(@PathVariable UUID customerId) {
        return service.getLimit(customerId);
    }

    @GetMapping("/limits")
    public List<CustomerLimitResponse> getAllLimits() {
        return service.getAllLimits();
    }

    @PostMapping("/limits/manual")
    @ResponseStatus(HttpStatus.CREATED)
    public CustomerLimitResponse setManualLimit(@Valid @RequestBody ManualCustomerLimitRequest request) {
        return service.setManualLimit(request);
    }

    @PostMapping("/limits/customer/{customerId}/consume")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void consumeLimit(@PathVariable UUID customerId, @RequestParam BigDecimal amount) {
        service.consumeLimit(customerId, amount);
    }

    @PostMapping("/limits/customer/{customerId}/release")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void releaseLimit(@PathVariable UUID customerId, @RequestParam BigDecimal amount) {
        service.releaseLimit(customerId, amount);
    }
}
