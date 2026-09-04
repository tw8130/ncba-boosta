package com.ncba.boosta.disbursement.service;

import com.ncba.boosta.disbursement.dto.DisbursementRequest;
import com.ncba.boosta.disbursement.dto.DisbursementResponse;
//import com.ncba.boosta.disbursement.dto.GoodsDeliveryRequest;
//import com.ncba.boosta.disbursement.dto.GoodsDeliveryResponse;

import java.util.List;
import java.util.UUID;

public interface DisbursementService {
    DisbursementResponse create(DisbursementRequest request);
    DisbursementResponse submitToT24(UUID disbursementId);
//    GoodsDeliveryResponse confirmGoodsDelivery(GoodsDeliveryRequest request);
    List<DisbursementResponse> getByLoanId(UUID loanId);
}
