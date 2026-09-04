package com.ncba.boosta.integration.service;

import com.ncba.boosta.integration.dto.IntegrationRequest;
import com.ncba.boosta.integration.dto.IntegrationResponse;
import com.ncba.boosta.integration.entity.IntegrationLog;
import com.ncba.boosta.integration.repository.IntegrationLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IntegrationServiceImpl implements IntegrationService {
    private final IntegrationLogRepository repository;

    @Override
    public IntegrationResponse log(IntegrationRequest request) {
        IntegrationLog log = IntegrationLog.builder().provider(request.provider()).operation(request.operation())
                .payload(request.payload()).build();
        return map(repository.save(log));
    }

    @Override
    public List<IntegrationResponse> getAll() {
        return repository.findAll().stream().map(this::map).toList();
    }

    private IntegrationResponse map(IntegrationLog value) {
        return new IntegrationResponse(value.getId(), value.getProvider(), value.getOperation(), value.getStatus(),
                value.getPayload(), value.getCreatedAt());
    }
}
