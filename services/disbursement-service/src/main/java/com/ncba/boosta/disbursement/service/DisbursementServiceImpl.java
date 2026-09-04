package com.ncba.boosta.disbursement.service;

import com.ncba.boosta.disbursement.client.T24Client;
import com.ncba.boosta.disbursement.dto.DisbursementRequest;
import com.ncba.boosta.disbursement.dto.DisbursementResponse;
//import com.ncba.boosta.disbursement.dto.GoodsDeliveryRequest;
//import com.ncba.boosta.disbursement.dto.GoodsDeliveryResponse;
import com.ncba.boosta.disbursement.entity.Disbursement;
//import com.ncba.boosta.disbursement.entity.GoodsDelivery;
import com.ncba.boosta.disbursement.repository.DisbursementRepository;
//import com.ncba.boosta.disbursement.repository.GoodsDeliveryRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.ncba.boosta.common.response.ApiResponse;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
public class DisbursementServiceImpl implements DisbursementService {
    private final DisbursementRepository repository;
    private final T24Client t24Client;
    private final RestClient loanClient;
    private final RestClient scoringClient;
    private final RestClient anchorClient;

    private static final ParameterizedTypeReference<ApiResponse<LoanDetails>> LOAN_RESPONSE =
            new ParameterizedTypeReference<>() {};

    public DisbursementServiceImpl(DisbursementRepository repository, T24Client t24Client,
                                   RestClient.Builder builder,
                                   @Value("${services.loan-url}") String loanUrl,
                                   @Value("${services.scoring-url}") String scoringUrl,
                                   @Value("${services.anchor-url}") String anchorUrl) {
        this.repository = repository;
        this.t24Client = t24Client;
        this.loanClient = builder.clone().baseUrl(loanUrl).build();
        this.scoringClient = builder.clone().baseUrl(scoringUrl).build();
        this.anchorClient = builder.clone().baseUrl(anchorUrl).build();
    }
//    private final GoodsDeliveryRepository deliveryRepository;

    @Override
    public DisbursementResponse create(DisbursementRequest request) {
        if (!repository.findByLoanId(request.loanId()).isEmpty()) {
            throw new IllegalStateException("A disbursement already exists for this loan");
        }

        ApiResponse<LoanDetails> loanResponse = loanClient.get()
                .uri("/api/v1/loans/{loanId}", request.loanId())
                .retrieve()
            .body(LOAN_RESPONSE);
        LoanDetails loan = loanResponse == null ? null : loanResponse.getData();
        if (loan == null) {
            throw new EntityNotFoundException("Loan not found");
        }
        if (!request.anchorId().equals(loan.anchorId())) {
            throw new IllegalArgumentException("The supplied anchor does not match the loan");
        }

        boolean anchorConsumed = false;
        boolean customerConsumed = false;
        Disbursement saved = null;
        try {
            consume(anchorClient, "/api/v1/anchors/{id}/consume-limit", request.anchorId(), request.amount());
            anchorConsumed = true;
            consume(scoringClient, "/api/scoring/limits/customer/{id}/consume", loan.customerId(), request.amount());
            customerConsumed = true;

            Disbursement disbursement = Disbursement.builder()
                    .loanId(request.loanId())
                    .anchorId(request.anchorId())
                    .amount(request.amount())
                    .currency(request.currency() == null ? "KES" : request.currency())
                    .manufacturerAccountNumber(request.manufacturerAccountNumber())
                    .build();
                    saved = repository.save(disbursement);
                    loanClient.post()
                        .uri("/api/v1/loans/{loanId}/disbursed", request.loanId())
                        .retrieve()
                        .toBodilessEntity();
                    return map(saved);
        } catch (RuntimeException exception) {
            if (saved != null && saved.getId() != null) {
                repository.deleteById(saved.getId());
            }
            if (customerConsumed) {
                release(scoringClient, "/api/scoring/limits/customer/{id}/release", loan.customerId(), request.amount());
            }
            if (anchorConsumed) {
                release(anchorClient, "/api/v1/anchors/{id}/release-limit", request.anchorId(), request.amount());
            }
            throw exception;
        }
    }

    private void consume(RestClient client, String path, UUID id, BigDecimal amount) {
        client.post().uri(path + "?amount={amount}", id, amount).retrieve().toBodilessEntity();
    }

    private void release(RestClient client, String path, UUID id, BigDecimal amount) {
        client.post().uri(path + "?amount={amount}", id, amount).retrieve().toBodilessEntity();
    }

    @Override
    public DisbursementResponse submitToT24(UUID disbursementId) {
        Disbursement value = repository.findById(disbursementId)
                .orElseThrow(() -> new EntityNotFoundException("Disbursement not found"));
        if (!"PENDING".equals(value.getStatus())) {
            throw new IllegalStateException("Only pending disbursements can be submitted");
        }
        DisbursementRequest request = new DisbursementRequest(value.getLoanId(), value.getAnchorId(), value.getAmount(),
                value.getCurrency(), value.getManufacturerAccountNumber());
        var response = t24Client.disburse(request);
        if (response == null || response.reference() == null) {
            throw new IllegalStateException("T24 returned no transaction reference");
        }
        value.setT24Reference(response.reference());
        value.setStatus("SUBMITTED");
        return map(repository.save(value));
    }

    @Override
    public List<DisbursementResponse> getByLoanId(UUID loanId) {
        return repository.findByLoanId(loanId).stream().map(this::map).toList();
    }
//
//    @Override
//    public GoodsDeliveryResponse confirmGoodsDelivery(GoodsDeliveryRequest request) {
//        if (deliveryRepository.findByLoanId(request.loanId()).isPresent()) {
//            throw new IllegalStateException("Goods delivery is already confirmed for this loan");
//        }
//        Disbursement disbursement = repository.findByLoanId(request.loanId()).stream().findFirst()
//                .orElseThrow(() -> new EntityNotFoundException("Disbursement not found for loan"));
//        if (!"SUBMITTED".equals(disbursement.getStatus())) {
//            throw new IllegalStateException("Goods can only be delivered after T24 submission");
//        }
//        GoodsDelivery delivery = GoodsDelivery.builder().loanId(request.loanId()).customerId(request.customerId())
//                .anchorId(request.anchorId()).deliveryReference(request.deliveryReference())
//                .deliveredAt(java.time.LocalDateTime.now()).build();
//        return map(deliveryRepository.save(delivery));
//    }
//
//    private GoodsDeliveryResponse map(GoodsDelivery value) {
//        return new GoodsDeliveryResponse(value.getId(), value.getLoanId(), value.getCustomerId(), value.getAnchorId(),
//                value.getDeliveryReference(), value.getDeliveredAt());
//    }

    private DisbursementResponse map(Disbursement value) {
        return new DisbursementResponse(value.getId(), value.getLoanId(), value.getAnchorId(), value.getAmount(),
            value.getCurrency(), value.getManufacturerAccountNumber(), value.getStatus(), value.getT24Reference(),
            value.getCreatedAt());
    }

    private record LoanDetails(UUID customerId, UUID anchorId, BigDecimal principalTaken) {
    }
}
