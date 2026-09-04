package com.ncba.boosta.customer.service;

import com.ncba.boosta.customer.dto.CustomerRequestDto;
import com.ncba.boosta.customer.dto.CustomerResponseDto;

import java.util.List;
import java.util.UUID;

public interface CustomerService {
    CustomerResponseDto create(CustomerRequestDto r);

    CustomerResponseDto get(UUID id);

    List<CustomerResponseDto> all();
}
