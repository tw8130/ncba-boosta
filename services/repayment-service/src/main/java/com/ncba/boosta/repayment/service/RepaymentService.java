package com.ncba.boosta.repayment.service;

import com.ncba.boosta.repayment.dto.RepaymentRequest;
import com.ncba.boosta.repayment.dto.RepaymentResponse;

import java.util.List;
import java.util.UUID;

public interface RepaymentService {
    RepaymentResponse create(RepaymentRequest request);
    List<RepaymentResponse> getByLoanId(UUID loanId);
}
