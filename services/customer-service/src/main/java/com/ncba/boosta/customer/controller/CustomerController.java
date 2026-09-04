package com.ncba.boosta.customer.controller;

import com.ncba.boosta.common.response.ApiResponse;
import com.ncba.boosta.customer.dto.CustomerRequestDto;
import com.ncba.boosta.customer.dto.CustomerResponseDto;
import com.ncba.boosta.customer.service.CustomerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/customers")
@RequiredArgsConstructor
public class CustomerController {
    final CustomerService service;

    @PostMapping
    public ApiResponse<CustomerResponseDto> create(@Valid @RequestBody CustomerRequestDto r) {
        return ApiResponse.success("Customer created", service.create(r));
    }

    @GetMapping("/{id}")
    public ApiResponse<CustomerResponseDto> get(@PathVariable UUID id) {
        return ApiResponse.success("Customer retrieved", service.get(id));
    }

    @GetMapping
    public ApiResponse<List<CustomerResponseDto>> all() {
        return ApiResponse.success("Customers retrieved", service.all());
    }
}
