package com.ncba.boosta.repayment.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "repayments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Repayment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID loanId;

    @Column(nullable = false)
    private UUID customerId;

    @Column(nullable = false, precision = 19, scale = 2)
    private BigDecimal amount;

    @Builder.Default
    @Column(nullable = false)
    private String paymentMode = "BANK_TRANSFER";

//    @Column(nullable = false)
//    private String paymentMode = "MPESA_TRANSFER";

    @Builder.Default
    @Column(nullable = false)
    private String status = "RECEIVED";

    @Builder.Default
    @Column(nullable = false, updatable = false)
    private LocalDateTime paidAt = LocalDateTime.now();
}
