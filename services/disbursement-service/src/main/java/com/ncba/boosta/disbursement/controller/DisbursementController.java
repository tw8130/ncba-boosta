package com.ncba.boosta.disbursement.controller;

import com.ncba.boosta.disbursement.dto.DisbursementRequest;
import com.ncba.boosta.disbursement.dto.DisbursementResponse;
//import com.ncba.boosta.disbursement.dto.GoodsDeliveryRequest;
//import com.ncba.boosta.disbursement.dto.GoodsDeliveryResponse;
import jakarta.validation.Valid;
import com.ncba.boosta.disbursement.service.DisbursementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/disbursements")
@RequiredArgsConstructor
public class DisbursementController {
    private final DisbursementService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public DisbursementResponse create(@Valid @RequestBody DisbursementRequest request) {
        return service.create(request);
    }

    @PostMapping("/{disbursementId}/submit")
    public DisbursementResponse submit(@PathVariable UUID disbursementId) {
        return service.submitToT24(disbursementId);
    }

//    @PostMapping("/goods-delivered")
//    public GoodsDeliveryResponse confirmGoodsDelivery(@Valid @RequestBody GoodsDeliveryRequest request) {
//        return service.confirmGoodsDelivery(request);
//    }

    @GetMapping("/loan/{loanId}")
    public List<DisbursementResponse> getByLoan(@PathVariable UUID loanId) {
        return service.getByLoanId(loanId);
    }
}
