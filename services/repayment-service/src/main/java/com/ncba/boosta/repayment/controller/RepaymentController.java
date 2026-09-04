package com.ncba.boosta.repayment.controller;

import com.ncba.boosta.repayment.dto.RepaymentRequest;
import com.ncba.boosta.repayment.dto.RepaymentResponse;
import com.ncba.boosta.repayment.service.RepaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/repayments")
@RequiredArgsConstructor
public class RepaymentController {
    private final RepaymentService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RepaymentResponse create(@RequestBody RepaymentRequest request) {
        return service.create(request);
    }

    @GetMapping("/loan/{loanId}")
    public List<RepaymentResponse> getByLoan(@PathVariable UUID loanId) {
        return service.getByLoanId(loanId);
    }
}
