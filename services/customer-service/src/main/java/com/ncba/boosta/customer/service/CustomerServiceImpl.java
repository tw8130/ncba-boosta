package com.ncba.boosta.customer.service;

import com.ncba.boosta.customer.dto.CustomerRequestDto;
import com.ncba.boosta.customer.dto.CustomerResponseDto;
import com.ncba.boosta.customer.entity.BusinessType;
import com.ncba.boosta.customer.entity.Customer;
import com.ncba.boosta.customer.entity.IndustryType;
import com.ncba.boosta.customer.repository.BusinessTypeRepository;
import com.ncba.boosta.customer.repository.CustomerRepository;
import com.ncba.boosta.customer.repository.IndustryTypeRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {
    private final CustomerRepository repo;
    private final BusinessTypeRepository businessTypeRepository;
    private final IndustryTypeRepository industryTypeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public CustomerResponseDto create(CustomerRequestDto request) {
        if (request.getPassword() == null || request.getPassword().isBlank()) {
            throw new IllegalArgumentException("Password is required");
        }
        if (repo.existsByBusinessEmail(request.getBusinessEmail())) {
            throw new IllegalArgumentException("Business email already exists");
        }
        if (repo.existsByBusinessRegistrationNumber(request.getBusinessRegistrationNumber())) {
            throw new IllegalArgumentException("Registration number already exists");
        }
        if (repo.existsByAccountNumber(request.getAccountNumber())) {
            throw new IllegalArgumentException("Account number already exists");
        }

        BusinessType businessType = businessTypeRepository.findById(request.getBusinessTypeId())
                .orElseThrow(() -> new EntityNotFoundException("Business type not found"));
        IndustryType industryType = industryTypeRepository.findById(request.getIndustryTypeId())
                .orElseThrow(() -> new EntityNotFoundException("Industry type not found"));

        Customer customer = new Customer();
        customer.setBusinessName(request.getBusinessName());
        customer.setFirstName(request.getFirstName());
        customer.setSecondName(request.getSecondName());
        customer.setThirdName(request.getThirdName());
        customer.setBusinessEmail(request.getBusinessEmail());
        customer.setPhoneNumber(request.getPhoneNumber());
        customer.setAccountNumber(request.getAccountNumber());
        customer.setBaseNumber(request.getBaseNumber());
        customer.setDsaCode(request.getDsaCode());
        customer.setBusinessRegistrationNumber(request.getBusinessRegistrationNumber());
        customer.setBusinessType(businessType);
        customer.setIndustryType(industryType);
        customer.setAnchorId(request.getAnchorId());
        customer.setPasswordHash(passwordEncoder.encode(request.getPassword()));

        return map(repo.save(customer));
    }

    @Override
    public CustomerResponseDto get(UUID id) {
        return repo.findById(id)
                .map(this::map)
                .orElseThrow(() -> new EntityNotFoundException("Customer not found"));
    }

    @Override
    public List<CustomerResponseDto> all() {
        return repo.findAll().stream()
                .map(this::map)
                .toList();
    }

    private CustomerResponseDto map(Customer customer) {
        String fullName = String.join(" ",
                customer.getFirstName(),
                customer.getSecondName(),
                customer.getThirdName() == null ? "" : customer.getThirdName()
        ).trim();

        return CustomerResponseDto.builder()
                .id(customer.getId())
                .displayId(customer.getCustomerNumber())
                .ecosystemId(customer.getEcosystemId())
                .businessName(customer.getBusinessName())
                .fullName(fullName)
                .businessEmail(customer.getBusinessEmail())
                .phoneNumber(customer.getPhoneNumber())
                .accountNumber(customer.getAccountNumber())
                .baseNumber(customer.getBaseNumber())
                .dsaCode(customer.getDsaCode())
                .businessRegistrationNumber(customer.getBusinessRegistrationNumber())
                .customerStatus(customer.getCustomerStatus().name())
                .businessTypeId(customer.getBusinessType().getId())
                .businessTypeName(customer.getBusinessType().getDisplayName())
                .industryTypeId(customer.getIndustryType().getId())
                .industryTypeName(customer.getIndustryType().getDisplayName())
                .anchorId(customer.getAnchorId())
                .build();
    }
}
