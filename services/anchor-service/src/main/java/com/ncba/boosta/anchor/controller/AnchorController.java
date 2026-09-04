package com.ncba.boosta.anchor.controller;

import com.ncba.boosta.anchor.dto.AnchorRequestDto;
import com.ncba.boosta.anchor.dto.AnchorResponseDto;
import com.ncba.boosta.anchor.service.AnchorService;
import com.ncba.boosta.common.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.math.BigDecimal;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/v1/anchors")
@RequiredArgsConstructor
public class AnchorController {
    final AnchorService service;

    @PostMapping
    public ApiResponse<AnchorResponseDto> create(@Valid @RequestBody AnchorRequestDto r) {
        return ApiResponse.success("Anchor created", service.create(r));
    }

    @GetMapping("/{id}")
    public ApiResponse<AnchorResponseDto> get(@PathVariable UUID id) {
        return ApiResponse.success("Anchor retrieved", service.get(id));
    }

    @GetMapping
    public ApiResponse<List<AnchorResponseDto>> all() {
        return ApiResponse.success("Anchors retrieved", service.all());
    }

    @PostMapping("/{id}/consume-limit")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void consumeLimit(@PathVariable UUID id, @RequestParam BigDecimal amount) {
        service.consumeLimit(id, amount);
    }

    @PostMapping("/{id}/release-limit")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void releaseLimit(@PathVariable UUID id, @RequestParam BigDecimal amount) {
        service.releaseLimit(id, amount);
    }
}
