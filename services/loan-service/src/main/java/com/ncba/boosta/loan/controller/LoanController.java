package com.ncba.boosta.loan.controller;

import com.ncba.boosta.common.response.*;
import com.ncba.boosta.loan.dto.*;
import com.ncba.boosta.loan.service.*;
import com.ncba.boosta.loan.dto.LoanRepaymentRequest;
import jakarta.validation.*;
import lombok.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/v1/loans")
@RequiredArgsConstructor

public class LoanController {
    final LoanService service;
    @PostMapping
    public ApiResponse<LoanResponseDto>request
            (@Valid @RequestBody LoanRequestDto r,
             @RequestHeader(value = "X-User-Name", required = false) String userName)
    {
        return ApiResponse.success
                ("Loan request created",service.request(r, userName)
                );}

    @GetMapping("/{id}")
    public ApiResponse<LoanResponseDto>get
            (@PathVariable UUID id)
    {
        return ApiResponse.success
                ("Loan retrieved",service.get(id)
                );}

    @GetMapping
    public ApiResponse<List<LoanResponseDto>>all()
    {
        return ApiResponse.success
                ("Loans retrieved",service.all()
                );}

    @GetMapping("/customer/{id}")
    public ApiResponse<List<LoanResponseDto>>customer
            (@PathVariable UUID id)
    {
        return ApiResponse.success
                ("Customer loans retrieved",service.byCustomer(id)
                );}

        @PostMapping("/{id}/disbursed")
        public ApiResponse<LoanResponseDto> disbursed(@PathVariable UUID id) {
                return ApiResponse.success("Loan marked as disbursed", service.markDisbursed(id));
        }

        @PostMapping("/{id}/repayments")
        public ApiResponse<LoanResponseDto> repayment(@PathVariable UUID id,
                                                                                                   @Valid @RequestBody LoanRepaymentRequest request) {
                return ApiResponse.success("Loan repayment applied", service.applyRepayment(id, request));
        }
}
