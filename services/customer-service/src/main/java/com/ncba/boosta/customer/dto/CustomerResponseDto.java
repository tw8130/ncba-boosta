package com.ncba.boosta.customer.dto;

import lombok.*;

import java.util.UUID;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerResponseDto {
    UUID id;
    String displayId, ecosystemId,
            businessName, fullName,
            businessEmail, phoneNumber,
            accountNumber, baseNumber,
            dsaCode, businessRegistrationNumber,
            customerStatus, businessTypeId,
            businessTypeName, industryTypeId,
            industryTypeName;
    UUID anchorId;
}
