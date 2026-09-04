package com.ncba.boosta.loan.service;

import com.ncba.boosta.loan.dto.LoanRequestDto;
import com.ncba.boosta.loan.dto.LoanResponseDto;
import com.ncba.boosta.loan.dto.LoanRepaymentRequest;

import java.util.List;
import java.util.UUID;

public interface LoanService {
    LoanResponseDto request(LoanRequestDto r, String updatedBy);

    LoanResponseDto get(UUID id);

    List<LoanResponseDto> all();

    List<LoanResponseDto> byCustomer(UUID id);

    LoanResponseDto markDisbursed(UUID id);

    LoanResponseDto applyRepayment(UUID id, LoanRepaymentRequest request);
}
