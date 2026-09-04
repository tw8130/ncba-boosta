package com.ncba.boosta.loan.service;

import com.ncba.boosta.loan.dto.LoanRequestDto;
import com.ncba.boosta.loan.dto.LoanResponseDto;
import com.ncba.boosta.loan.dto.LoanRepaymentRequest;
import com.ncba.boosta.loan.entity.Loan;
import com.ncba.boosta.loan.entity.LoanPricingConfiguration;
import com.ncba.boosta.loan.entity.LoanStatus;
import com.ncba.boosta.loan.repository.LoanPricingConfigurationRepository;
import com.ncba.boosta.loan.repository.LoanRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import com.ncba.boosta.common.response.ApiResponse;
import org.springframework.core.ParameterizedTypeReference;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class LoanServiceImpl implements LoanService {
    final LoanRepository repo;
    final LoanPricingConfigurationRepository pricing;
    final LoanCalculationService calc;
    final RestClient customerClient;
    final RestClient anchorClient;

        private static final ParameterizedTypeReference<ApiResponse<CustomerDetails>> CUSTOMER_RESPONSE =
            new ParameterizedTypeReference<>() {};
        private static final ParameterizedTypeReference<ApiResponse<AnchorDetails>> ANCHOR_RESPONSE =
            new ParameterizedTypeReference<>() {};

    @Autowired
    public LoanServiceImpl(LoanRepository repo, LoanPricingConfigurationRepository pricing,
                           LoanCalculationService calc, RestClient.Builder builder,
                           @Value("${services.customer-url}") String customerUrl,
                           @Value("${services.anchor-url}") String anchorUrl) {
        this.repo = repo;
        this.pricing = pricing;
        this.calc = calc;
        this.customerClient = builder.baseUrl(customerUrl).build();
        this.anchorClient = builder.clone().baseUrl(anchorUrl).build();
    }

    public LoanResponseDto request(LoanRequestDto d, String updatedBy) {
        ApiResponse<CustomerDetails> customerResponse = customerClient.get()
                .uri("/api/v1/customers/{customerId}", d.getCustomerId())
                .retrieve()
                .body(CUSTOMER_RESPONSE);
        CustomerDetails customer = customerResponse == null ? null : customerResponse.getData();
        if (customer == null) {
            throw new EntityNotFoundException("Customer not found");
        }
        if (!d.getBaseNumber().equals(customer.baseNumber())) {
            throw new IllegalArgumentException("Customer ID and base number do not match");
        }
        if (customer.anchorId() == null) {
            throw new IllegalStateException("Customer is not mapped to an anchor");
        }
        ApiResponse<AnchorDetails> anchorResponse = anchorClient.get()
                .uri("/api/v1/anchors/{anchorId}", customer.anchorId())
                .retrieve()
                .body(ANCHOR_RESPONSE);
        AnchorDetails anchor = anchorResponse == null ? null : anchorResponse.getData();
        if (anchor == null || anchor.anchorCode() == null || anchor.anchorCode().isBlank()) {
            throw new EntityNotFoundException("Registered anchor not found");
        }
        LoanPricingConfiguration p = pricing.findFirstByActiveTrueAndEffectiveFromLessThanEqualOrderByEffectiveFromDesc(LocalDate.now()).orElseThrow(() -> new EntityNotFoundException("No active pricing configuration"));
        LocalDate estimatedDueDate = LocalDate.now().plusDays(d.getDurationDays());
        var a = calc.calculate(d.getPrincipalTaken(), estimatedDueDate, p);
        Loan l = new Loan();
        l.setLoanNumber("LN-" + UUID.randomUUID().toString().substring(0, 12).toUpperCase());
        l.setCustomerId(d.getCustomerId());
        l.setAnchorId(customer.anchorId());
        l.setAnchorCode(anchor.anchorCode());
        l.setLoanCount((int) repo.countByCustomerId(d.getCustomerId()) + 1);
        l.setPricingCode(p.getPricingCode());
        l.setFacilityFeeRate(p.getFacilityFeeRate());
        l.setBaseRate(p.getBaseRate());
        l.setExciseDutyRate(p.getExciseDutyRate());
        l.setMarginRate(p.getMarginRate());
        l.setPenaltyInterestRate(p.getPenaltyInterestRate());
        l.setFacilityFeeAmount(a.fee());
        l.setExciseDutyAmount(a.duty());
        l.setUpfrontChargesAmount(a.upfront());
        l.setNetDisbursementAmount(a.net());
        l.setPrincipalTaken(d.getPrincipalTaken());
        l.setInterestRate(p.getInterestRate());
        l.setInterestAsToday(a.interest());
        l.setRepayAmount(a.repay());
        l.setRepaidAmount(BigDecimal.ZERO);
        l.setBalanceAmount(a.repay());
        l.setOverdueAmount(a.overdue());
        l.setDurationDays(d.getDurationDays());
        l.setDueDate(null);
        l.setLoanStatus(LoanStatus.LOAN_REQUESTED);
        l.setUpdatedBy(updatedBy == null || updatedBy.isBlank() ? "SYSTEM" : updatedBy);
        return map(repo.save(l));
    }

    public LoanResponseDto get(UUID id) {
        return repo.findById(id).map(this::map).orElseThrow(() -> new EntityNotFoundException("Loan not found"));
    }

    public List<LoanResponseDto> all() {
        return repo.findAll().stream().map(this::map).toList();
    }

    public List<LoanResponseDto> byCustomer(UUID id) {
        return repo.findByCustomerId(id).stream().map(this::map).toList();
    }

    @Override
    public LoanResponseDto markDisbursed(UUID id) {
        Loan loan = repo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Loan not found"));
        if (loan.getLoanStatus() == LoanStatus.DISBURSED) {
            return map(loan);
        }
        if (loan.getLoanStatus() != LoanStatus.LOAN_REQUESTED
                && loan.getLoanStatus() != LoanStatus.DISBURSEMENT_PENDING) {
            throw new IllegalStateException("Loan cannot be disbursed from status " + loan.getLoanStatus());
        }
        loan.setLoanStatus(LoanStatus.DISBURSED);
        loan.setFundedDate(LocalDate.now());
        loan.setFundedAt(java.time.LocalDateTime.now());
        loan.setDueDate(loan.getFundedDate().plusDays(loan.getDurationDays()));
        return map(repo.save(loan));
    }

    @Override
    public LoanResponseDto applyRepayment(UUID id, LoanRepaymentRequest request) {
        Loan loan = repo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Loan not found"));
        if (!loan.getCustomerId().equals(request.customerId())) {
            throw new IllegalArgumentException("Repayment customer does not match the loan customer");
        }
        if (loan.getLoanStatus() != LoanStatus.DISBURSED
                && loan.getLoanStatus() != LoanStatus.ACTIVE
                && loan.getLoanStatus() != LoanStatus.PARTIALLY_PAID
                && loan.getLoanStatus() != LoanStatus.OVERDUE) {
            throw new IllegalStateException("Loan cannot receive repayment in status " + loan.getLoanStatus());
        }
        BigDecimal balance = loan.getBalanceAmount() == null ? loan.getRepayAmount() : loan.getBalanceAmount();
        BigDecimal repaid = loan.getRepaidAmount() == null ? BigDecimal.ZERO : loan.getRepaidAmount();
        if (balance == null || request.amount().compareTo(balance) > 0) {
            throw new IllegalArgumentException("Repayment amount cannot exceed the outstanding balance");
        }
        BigDecimal newBalance = balance.subtract(request.amount());
        loan.setRepaidAmount(repaid.add(request.amount()));
        loan.setBalanceAmount(newBalance);
        loan.setLoanStatus(newBalance.signum() == 0 ? LoanStatus.FULLY_REPAID : LoanStatus.PARTIALLY_PAID);
        return map(repo.save(loan));
    }

    LoanResponseDto map(Loan l) {
        return LoanResponseDto.builder().id(l.getId()).loanNumber(l.getLoanNumber()).customerId(l.getCustomerId()).anchorId(l.getAnchorId()).anchorCode(l.getAnchorCode()).pricingCode(l.getPricingCode()).facilityFeeAmount(l.getFacilityFeeAmount()).exciseDutyAmount(l.getExciseDutyAmount()).upfrontChargesAmount(l.getUpfrontChargesAmount()).netDisbursementAmount(l.getNetDisbursementAmount()).interestAmount(l.getInterestAsToday()).repayAmount(l.getRepayAmount()).repaidAmount(l.getRepaidAmount()).balanceAmount(l.getBalanceAmount()).overdueAmount(l.getOverdueAmount()).durationDays(l.getDurationDays()).dueDate(l.getDueDate()).fundedDate(l.getFundedDate()).fundedAt(l.getFundedAt()).updatedAt(l.getUpdatedAt()).updatedBy(l.getUpdatedBy()).loanStatus(l.getLoanStatus().name()).build();
    }

    private record CustomerDetails(String baseNumber, UUID anchorId) {
    }

    private record AnchorDetails(String anchorCode) {
    }
}
