package com.ncba.boosta.integration.controller;

import com.ncba.boosta.integration.dto.IntegrationRequest;
import com.ncba.boosta.integration.dto.IntegrationResponse;
import com.ncba.boosta.integration.service.IntegrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/integrations")
@RequiredArgsConstructor
public class IntegrationController {
    private final IntegrationService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public IntegrationResponse log(@RequestBody IntegrationRequest request) {
        return service.log(request);
    }

    @GetMapping
    public List<IntegrationResponse> getAll() {
        return service.getAll();
    }
}
