package com.ncba.boosta.customer.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CustomerRequestDto {
    @NotBlank
    String businessName;
    @NotBlank
    String password;
    @NotBlank
    String firstName;
    @NotBlank
    String secondName;
    String thirdName;
    @NotBlank
    @Email
    String businessEmail;
    @NotBlank
    String phoneNumber;
    @NotBlank
    String accountNumber;
    @NotBlank
    String baseNumber;
    String dsaCode;
    @NotBlank
    String businessRegistrationNumber;
    @NotBlank
    String businessTypeId;
    @NotBlank
    String industryTypeId;
    UUID anchorId;
}
