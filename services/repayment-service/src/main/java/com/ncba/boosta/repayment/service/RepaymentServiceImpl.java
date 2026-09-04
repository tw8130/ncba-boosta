package com.ncba.boosta.repayment.service;

import com.ncba.boosta.repayment.dto.RepaymentRequest;
import com.ncba.boosta.repayment.dto.RepaymentResponse;
import com.ncba.boosta.repayment.entity.Repayment;
import com.ncba.boosta.repayment.repository.RepaymentRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.UUID;

@Service
public class RepaymentServiceImpl implements RepaymentService {
    private final RepaymentRepository repository;
    private final RestClient loanClient;

    public RepaymentServiceImpl(RepaymentRepository repository, RestClient.Builder builder,
                                @Value("${services.loan-url}") String loanUrl) {
        this.repository = repository;
        this.loanClient = builder.baseUrl(loanUrl).build();
    }

    @Override
    public RepaymentResponse create(RepaymentRequest request) {
        Repayment repayment = Repayment.builder().loanId(request.loanId()).customerId(request.customerId())
                .amount(request.amount()).paymentMode(request.paymentMode() == null ? "BANK_TRANSFER" : request.paymentMode()).build();
        Repayment saved = repository.save(repayment);
        try {
            loanClient.post()
                .uri("/api/v1/loans/{loanId}/repayments", request.loanId())
                .body(new LoanUpdateRequest(request.customerId(), request.amount()))
                .retrieve()
                .toBodilessEntity();
        } catch (RuntimeException exception) {
            if (saved.getId() != null) {
            repository.deleteById(saved.getId());
            }
            throw exception;
        }
        return map(saved);
    }

    @Override
    public List<RepaymentResponse> getByLoanId(UUID loanId) {
        return repository.findByLoanId(loanId).stream().map(this::map).toList();
    }

    private RepaymentResponse map(Repayment value) {
        return new RepaymentResponse(value.getId(), value.getLoanId(), value.getCustomerId(), value.getAmount(),
                value.getPaymentMode(), value.getStatus(), value.getPaidAt());
    }

    private record LoanUpdateRequest(UUID customerId, java.math.BigDecimal amount) {
    }
}
