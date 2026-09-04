package com.ncba.boosta.integration.service;

import com.ncba.boosta.integration.dto.IntegrationRequest;
import com.ncba.boosta.integration.dto.IntegrationResponse;

import java.util.List;

public interface IntegrationService {
    IntegrationResponse log(IntegrationRequest request);
    List<IntegrationResponse> getAll();
}
