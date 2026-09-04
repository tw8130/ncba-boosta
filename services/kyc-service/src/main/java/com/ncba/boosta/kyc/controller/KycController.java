package com.ncba.boosta.kyc.controller;

import com.ncba.boosta.kyc.dto.KycProfileRequest;
import com.ncba.boosta.kyc.dto.KycProfileResponse;
import com.ncba.boosta.kyc.service.KycService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/kyc")
@RequiredArgsConstructor
public class KycController {
    private final KycService service;

    @PostMapping("/profiles")
    @ResponseStatus(HttpStatus.CREATED)
    public KycProfileResponse create(@RequestBody KycProfileRequest request) {
        return service.create(request);
    }

    @GetMapping("/profiles/customer/{customerId}")
    public KycProfileResponse getByCustomer(@PathVariable UUID customerId) {
        return service.getByCustomerId(customerId);
    }
}
