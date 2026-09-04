package com.ncba.boosta.anchor.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "anchors")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Anchor {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    UUID id;
    @Column(unique = true)
    String anchorNumber;
    @Column(nullable = false)
    String anchorName;
    @Column(nullable = false, unique = true)
    String anchorCode;
    @Column(nullable = false, unique = true)
    String registrationNumber;
    @Column(nullable = false, unique = true)
    String corporateEmail;
    String contactPersonName, contactPhoneNumber, contactPersonEmail;
    @Column(nullable = false, precision = 19, scale = 2)
    BigDecimal totalPortfolioLimit;
    @Column(nullable = false, precision = 19, scale = 2)
    BigDecimal availablePortfolioLimit;
    String financialYear, scoringBatchReference;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    AnchorStatus anchorStatus;
    @Column(nullable = false)
    Boolean isActive = true;

    @Column(nullable = false, updatable = false)
    LocalDateTime createdAt;

    @Column(nullable = false, updatable = false)
    String createdBy;

    @PrePersist
    void create() {
        if (anchorNumber == null) {
            anchorNumber = "ANC-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        }
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (createdBy == null) {
            createdBy = "SYSTEM";
        }
    }
}
